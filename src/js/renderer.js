import { NKAS_L2D_BASE } from './constants.js';

export class Renderer {
    constructor(containerId, fallbackImgId, options = {}) {
        this.containerId = containerId;
        this.containerEl = document.getElementById(containerId);
        this.fallbackImgEl = document.getElementById(fallbackImgId);
        this.onZoomChange = options.onZoomChange || null;
        this.onLoadStateChange = options.onLoadStateChange || null;
        this.onPoke = options.onPoke || null;

        this.spinePlayer = null;
        this.renderToken = 0;
        this.pendingTimer = null;

        this.zoomLevel = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        this.isDragging = false;
        this.dragMoved = false;
        this.dragStartX = 0;
        this.dragStartY = 0;

        this.setupViewportControls();
    }

    setupViewportControls() {
        const btnZoomIn = document.getElementById('btn-zoom-in');
        const btnZoomOut = document.getElementById('btn-zoom-out');
        const btnZoomReset = document.getElementById('btn-zoom-reset');

        btnZoomIn?.addEventListener('click', () => this.adjustZoom(1.18));
        btnZoomOut?.addEventListener('click', () => this.adjustZoom(0.84));
        btnZoomReset?.addEventListener('click', () => this.resetViewport());

        this.containerEl.addEventListener('wheel', (e) => {
            if (!this.spinePlayer) return;
            e.preventDefault();
            this.adjustZoom(e.deltaY > 0 ? 0.88 : 1.14);
        }, { passive: false });

        this.containerEl.addEventListener('pointerdown', (e) => {
            if (!this.spinePlayer || e.button !== 0) return;
            this.isDragging = true;
            this.dragMoved = false;
            this.dragStartX = e.clientX;
            this.dragStartY = e.clientY;
            this.containerEl.setPointerCapture?.(e.pointerId);
            this.containerEl.classList.add('dragging');
        });

        this.containerEl.addEventListener('pointermove', (e) => {
            if (!this.isDragging || !this.spinePlayer) return;
            const dx = e.clientX - this.dragStartX;
            const dy = e.clientY - this.dragStartY;

            if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
                this.dragMoved = true;
            }

            this.offsetX += dx;
            this.offsetY += dy;
            this.dragStartX = e.clientX;
            this.dragStartY = e.clientY;
            this.applyViewportTransform();
        });

        const endDrag = () => {
            if (!this.isDragging) return;
            const wasClick = !this.dragMoved;
            this.isDragging = false;
            this.containerEl.classList.remove('dragging');
            if (wasClick) {
                const played = this.playClickAnimation();
                if (played && this.onPoke) this.onPoke();
            }
        };

        this.containerEl.addEventListener('pointerup', endDrag);
        this.containerEl.addEventListener('pointercancel', endDrag);
    }

    adjustZoom(factor) {
        if (!this.spinePlayer) return;
        this.zoomLevel = Math.max(0.35, Math.min(this.zoomLevel * factor, 4.5));
        this.applyViewportTransform();
        this.emitZoom();
    }

    resetViewport() {
        this.zoomLevel = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        this.applyViewportTransform();
        this.emitZoom();
    }

    emitZoom() {
        if (this.onZoomChange) {
            this.onZoomChange(Math.round(this.zoomLevel * 100));
        }
    }

    applyViewportTransform() {
        if (!this.spinePlayer) return;
        const track = this.spinePlayer.animationState?.tracks?.[0];
        this.spinePlayer.setViewport(track?.animation?.name || 'idle');
    }

    playClickAnimation() {
        const state = this.spinePlayer?.animationState;
        if (!state || typeof state.setAnimation !== 'function') return false;

        const animations = this.spinePlayer.skeleton?.data?.animations || [];
        const target = animations.find(a => a && (a.name === 'expression_0' || a.name === 'action'));
        if (!target) return false;

        try {
            state.setAnimation(0, target.name, false);
            state.addAnimation(0, 'idle', true, 0);
            return true;
        } catch {
            return false;
        }
    }

    renderCharacter(character) {
        const token = ++this.renderToken;
        const charId = character.id;
        const skelUrl = `${NKAS_L2D_BASE}/${charId}/idle/${charId}.skel`;
        const atlasUrl = `${NKAS_L2D_BASE}/${charId}/idle/${charId}.atlas`;
        const pngUrl = `${NKAS_L2D_BASE}/${charId}/idle/${charId}.png`;

        this.cleanup();
        this.onLoadStateChange?.('loading');

        this.fallbackImgEl.style.display = 'none';
        this.containerEl.style.display = 'block';

        this.pendingTimer = setTimeout(() => {
            if (token !== this.renderToken) return;

            try {
                const playerInstance = new spine.SpinePlayer(this.containerId, {
                    skelUrl,
                    atlasUrl,
                    animation: 'idle',
                    alpha: true,
                    preserveDrawingBuffer: true,
                    backgroundColor: '#00000000',
                    showControls: false,
                    premultipliedAlpha: true,
                    viewport: {
                        padTop: '4%',
                        padBottom: '2%',
                        padLeft: '0%',
                        padRight: '0%'
                    },
                    success: (player) => {
                        if (token !== this.renderToken) {
                            try { player.dispose(); } catch {}
                            return;
                        }

                        // Hook viewport so zoom & pan stay sharp in WebGL world space
                        const originalSetViewport = player.setViewport.bind(player);
                        player.setViewport = (...args) => {
                            const res = originalSetViewport.apply(player, args);
                            const cv = player.currentViewport;
                            if (cv) {
                                const origW = cv.width;
                                const origH = cv.height;
                                cv.width /= this.zoomLevel;
                                cv.height /= this.zoomLevel;
                                cv.x += (origW - cv.width) / 2;
                                cv.y += (origH - cv.height) / 2;

                                const canvasW = player.canvas.clientWidth || 800;
                                const canvasH = player.canvas.clientHeight || 800;
                                cv.x -= this.offsetX * (cv.width / canvasW);
                                cv.y += this.offsetY * (cv.height / canvasH);
                            }
                            return res;
                        };

                        this.resetViewport();
                        this.onLoadStateChange?.('ready');
                    },
                    error: () => {
                        if (token !== this.renderToken) return;
                        this.showFallback(pngUrl);
                    }
                });

                this.spinePlayer = playerInstance;
            } catch {
                if (token !== this.renderToken) return;
                this.showFallback(pngUrl);
            }
        }, 0);
    }

    showFallback(pngUrl) {
        this.cleanup();
        this.containerEl.style.display = 'none';
        this.fallbackImgEl.crossOrigin = 'anonymous';
        this.fallbackImgEl.onerror = () => {
            this.fallbackImgEl.style.display = 'none';
            this.onLoadStateChange?.('error');
        };
        this.fallbackImgEl.onload = () => {
            this.onLoadStateChange?.('ready');
        };
        this.fallbackImgEl.src = pngUrl;
        this.fallbackImgEl.style.display = 'block';
    }

    captureFrame({ resetView = true } = {}) {
        const canvas = this.spinePlayer?.canvas;
        if (canvas && canvas.width > 0 && canvas.height > 0) {
            const viewChanged =
                resetView &&
                (this.zoomLevel !== 1 || this.offsetX !== 0 || this.offsetY !== 0);

            const prevZoom = this.zoomLevel;
            const prevX = this.offsetX;
            const prevY = this.offsetY;

            if (viewChanged) {
                this.zoomLevel = 1;
                this.offsetX = 0;
                this.offsetY = 0;
                this.applyViewportTransform();
                this.spinePlayer.previousViewport = null;
            }

            try {
                this.spinePlayer.drawFrame?.(false);
            } catch {}

            const snap = document.createElement('canvas');
            snap.width = canvas.width;
            snap.height = canvas.height;
            snap.getContext('2d').drawImage(canvas, 0, 0);

            if (viewChanged) {
                this.zoomLevel = prevZoom;
                this.offsetX = prevX;
                this.offsetY = prevY;
                this.applyViewportTransform();
                this.spinePlayer.previousViewport = null;
                try {
                    this.spinePlayer.drawFrame?.(false);
                } catch {}
            }

            return {
                source: snap,
                width: snap.width,
                height: snap.height
            };
        }

        if (
            this.fallbackImgEl &&
            this.fallbackImgEl.style.display !== 'none' &&
            this.fallbackImgEl.complete &&
            this.fallbackImgEl.naturalWidth > 0
        ) {
            return {
                source: this.fallbackImgEl,
                width: this.fallbackImgEl.naturalWidth,
                height: this.fallbackImgEl.naturalHeight
            };
        }

        return null;
    }

    cleanup() {
        if (this.pendingTimer) {
            clearTimeout(this.pendingTimer);
            this.pendingTimer = null;
        }
        if (this.spinePlayer) {
            try {
                this.spinePlayer.dispose();
            } catch {}
            this.spinePlayer = null;
        }
        this.containerEl.innerHTML = '';
        this.fallbackImgEl.removeAttribute('src');
    }
}

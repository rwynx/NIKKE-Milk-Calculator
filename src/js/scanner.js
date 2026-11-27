export class BiometricScanner {
    constructor(layerEl) {
        this.layer = layerEl;
        this.beam = layerEl.querySelector('#scan-beam');
        this.grid = layerEl.querySelector('#scan-grid');
        this.reticle = layerEl.querySelector('#scan-reticle');
        this.reticleLabel = layerEl.querySelector('#scan-reticle-label');
        this.brackets = layerEl.querySelector('#scan-brackets');
        this.alertBanner = layerEl.querySelector('#scan-alert');
        this.telCoords = layerEl.querySelector('#tel-coords');
        this.telDensity = layerEl.querySelector('#tel-density');
        this.telStatus = layerEl.querySelector('#tel-status');

        this.rafId = null;
        this.activeTweens = [];
        this.alertTimeout = null;
    }

    start(subjectId) {
        this.stop(true);
        this.layer.classList.remove('mode-alert', 'mode-outlier');
        this.layer.classList.add('active');
        this.alertBanner.textContent = '';
        this.reticleLabel.textContent = 'ACQUIRING';
        this.telStatus.textContent = `SYNC // ${subjectId.toUpperCase()}`;

        gsap.set(this.layer, { opacity: 0 });
        gsap.set(this.brackets, { scale: 1.12, opacity: 0 });
        gsap.set(this.beam, { top: '-4%' });
        gsap.set(this.grid, { clipPath: 'inset(0% 0% 100% 0%)' });
        gsap.set(this.reticle, { left: '50%', top: '34%', scale: 1.35, opacity: 0, rotation: -35 });

        this.activeTweens.push(
            gsap.to(this.layer, { opacity: 1, duration: 0.25, ease: 'power2.out' }),
            gsap.to(this.brackets, { scale: 1, opacity: 1, duration: 0.45, ease: 'expo.out' }),
            gsap.to(this.beam, {
                top: '102%',
                duration: 2.3,
                ease: 'none',
                repeat: -1,
                yoyo: true
            }),
            gsap.to(this.grid, {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 2.3,
                ease: 'none',
                repeat: -1,
                yoyo: true
            })
        );

        // reticle -- upper torso across 3 points then lock
        const lockTl = gsap.timeline();
        lockTl
            .to(this.reticle, { opacity: 1, scale: 1.1, rotation: 0, duration: 0.35, ease: 'power3.out' })
            .to(this.reticle, { left: '44%', top: '42%', duration: 0.55, ease: 'power2.inOut' }, '+=0.25')
            .to(this.reticle, { left: '56%', top: '40%', duration: 0.5, ease: 'power2.inOut' }, '+=0.15')
            .to(this.reticle, {
                left: '50%',
                top: '44%',
                scale: 0.92,
                rotation: 45,
                duration: 0.45,
                ease: 'expo.out',
                onComplete: () => {
                    this.reticleLabel.textContent = 'LOCKED';
                    this.reticle.classList.add('locked');
                }
            }, '+=0.15');

        this.activeTweens.push(lockTl);
        this.startTelemetryLoop();
    }

    triggerAlert(mode, text) {
        clearTimeout(this.alertTimeout);
        this.layer.classList.remove('mode-alert', 'mode-outlier');
        this.layer.classList.add(mode === 'alert' ? 'mode-alert' : 'mode-outlier');
        this.alertBanner.textContent = text;
        this.alertBanner.classList.add('visible');

        this.alertTimeout = setTimeout(() => {
            this.layer.classList.remove('mode-alert', 'mode-outlier');
            this.alertBanner.classList.remove('visible');
        }, 1700);
    }

    startTelemetryLoop() {
        let last = 0;
        const tick = (now) => {
            if (now - last > 85) {
                last = now;
                const x = (Math.random() * 9.9 + 45).toFixed(2);
                const y = (Math.random() * 8.4 + 38).toFixed(2);
                const dens = (Math.random() * 0.48 + 0.51).toFixed(3);
                this.telCoords.textContent = `X:${x}  Y:${y}`;
                this.telDensity.textContent = `IDX ${dens} // 60HZ`;
            }
            this.rafId = requestAnimationFrame(tick);
        };
        this.rafId = requestAnimationFrame(tick);
    }

    stop(immediate = false) {
        clearTimeout(this.alertTimeout);
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        this.activeTweens.forEach(t => t.kill());
        this.activeTweens = [];
        this.reticle.classList.remove('locked');
        this.alertBanner.classList.remove('visible');
        this.layer.classList.remove('mode-alert', 'mode-outlier');

        if (immediate) {
            gsap.set(this.layer, { opacity: 0 });
            this.layer.classList.remove('active');
            return;
        }

        gsap.to(this.layer, {
            opacity: 0,
            duration: 0.35,
            ease: 'power2.out',
            onComplete: () => this.layer.classList.remove('active')
        });
    }
}

import { CharacterLoader } from './character-loader.js';
import { Calculator } from './calculator.js';
import { Renderer } from './renderer.js';
import { BiometricScanner } from './scanner.js';
import { SoundFX } from './sfx.js';
import { renderShareCard } from './share-card.js';
import {
    BACKGROUNDS,
    MANUFACTURERS,
    NKAS_THUMB_BASE,
    DIAGNOSTIC_POOLS,
    MUSTANG_MEME_BOOST_IDS,
    MEME_ASSETS
} from './constants.js';

const SCENE_STORAGE_KEY = 'nikke_mc_scene';
const MEMES_STORAGE_KEY = 'nikke_mc_memes';

function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
}

function safeStorageSet(key, val) {
    try { localStorage.setItem(key, val); } catch {}
}

class App {
    constructor() {
        this.loader = new CharacterLoader();
        this.calculator = null;
        this.sfx = new SoundFX();

        this.characters = [];
        this.filteredCharacters = [];
        this.currentCharacter = null;
        this.skinCatalog = new Map();
        this.activeSkinId = null;
        this.activeSkinLabel = null;
        this.lastReport = null;
        this.shareBlob = null;
        this.shareObjectUrl = null;
        this.shareRenderToken = 0;
        this.activeMfgFilter = 'ALL';
        this.searchQuery = '';
        this.isScanning = false;
        this.activeTimeline = null;
        this.memeTimeline = null;
        this.memeToken = 0;
        this.bgModalBuilt = false;
        this.memesEnabled = safeStorageGet(MEMES_STORAGE_KEY) !== 'off';
        const savedBg = safeStorageGet(SCENE_STORAGE_KEY);
        if (savedBg === '') {
            this.currentBg = '';
        } else if (savedBg && BACKGROUNDS.includes(savedBg)) {
            this.currentBg = savedBg;
        } else if (savedBg && BACKGROUNDS.includes(savedBg.replace(/\.png$/i, '.webp'))) {
            this.currentBg = savedBg.replace(/\.png$/i, '.webp');
        } else {
            this.currentBg = 'BlackMoon.webp';
        }

        this.el = {
            charList: document.getElementById('character-list'),
            charSearch: document.getElementById('character-search'),
            charCount: document.getElementById('character-count'),
            mfgFilters: document.getElementById('mfg-filters'),
            btnRandom: document.getElementById('btn-random'),

            sceneBg: document.getElementById('scene-background'),
            btnSceneBg: document.getElementById('btn-scene-bg'),
            sceneBgThumb: document.getElementById('scene-bg-thumb'),
            sceneBgName: document.getElementById('current-scene-name'),
            bgModal: document.getElementById('bg-modal'),
            bgModalClose: document.getElementById('bg-modal-close'),
            bgSearch: document.getElementById('bg-search'),
            bgCount: document.getElementById('bg-count'),
            bgGrid: document.getElementById('bg-grid'),
            btnAbout: document.getElementById('btn-about'),
            aboutModal: document.getElementById('about-modal'),
            aboutModalClose: document.getElementById('about-modal-close'),

            subjectName: document.getElementById('viewer-subject-name'),
            subjectId: document.getElementById('viewer-subject-id'),
            viewerLoader: document.getElementById('viewer-loader'),
            memeOverlay: document.getElementById('meme-overlay'),
            memeImage: document.getElementById('meme-image'),
            zoomReadout: document.getElementById('btn-zoom-reset'),
            btnReact: document.getElementById('btn-react'),
            skinPicker: document.getElementById('skin-picker'),
            btnSkin: document.getElementById('btn-skin'),
            skinCount: document.getElementById('skin-count'),
            skinName: document.getElementById('current-skin-name'),
            skinMenu: document.getElementById('skin-menu'),

            btnSfx: document.getElementById('btn-sfx'),
            btnMemes: document.getElementById('btn-memes'),
            terminalEl: document.querySelector('.terminal'),
            terminalLog: document.getElementById('terminal-log'),
            progressRow: document.getElementById('terminal-progress-row'),
            progressFill: document.getElementById('terminal-progress-fill'),
            progressText: document.getElementById('terminal-progress-text'),

            mfgCard: document.getElementById('mfg-card'),
            mfgIcon: document.getElementById('mfg-icon'),
            outMfg: document.getElementById('out-mfg'),
            outSquad: document.getElementById('out-squad'),
            outDaily: document.getElementById('out-daily'),
            outTier: document.getElementById('out-tier'),
            outConf: document.getElementById('out-conf'),
            outRange: document.getElementById('out-range'),

            btnRun: document.getElementById('btn-run'),
            btnShare: document.getElementById('btn-share'),

            shareModal: document.getElementById('share-modal'),
            shareModalClose: document.getElementById('share-modal-close'),
            sharePreviewImg: document.getElementById('share-preview-img'),
            shareLoading: document.getElementById('share-loading'),
            btnShareCopyImg: document.getElementById('btn-share-copy-img'),
            btnShareDownload: document.getElementById('btn-share-download'),
            btnShareCopyText: document.getElementById('btn-share-copy-text')
        };

        this.scanner = new BiometricScanner(document.getElementById('biometric-scan-layer'));
        this.renderer = new Renderer('player-container', 'fallback-image', {
            onZoomChange: (pct) => {
                this.el.zoomReadout.textContent = `${pct}%`;
            },
            onLoadStateChange: (state) => {
                this.el.viewerLoader.classList.toggle('visible', state === 'loading');
            },
            onPoke: () => this.sfx.click()
        });

        this.sortedBackgrounds = this.sortBackgrounds([...BACKGROUNDS]);
        this.init();
    }

    async init() {
        this.bindEvents();
        this.updateSfxButton();
        this.updateMemesButton();
        this.applySceneBackground(this.currentBg, false);

        this.loader.loadSkinCatalog().then((catalog) => {
            this.skinCatalog = catalog;
            if (this.currentCharacter) {
                this.updateSkinPicker(this.currentCharacter);
            }
        });

        try {
            await this.loadRegistry();
        } catch (error) {
            console.error('Initialization failed:', error);
            this.showLoadError(error);
        }
    }

    async loadRegistry() {
        this.el.charCount.textContent = 'SYNCING...';
        const data = await this.loader.loadAllData();
        this.characters = data.characters;
        this.calculator = new Calculator(data.productionRules, data.characterProduction);

        this.renderMfgFilters();
        this.applyFilters();

        if (this.characters.length > 0) {
            const defaultChar = this.characters.find(c => c.id === 'c500_00') || this.characters[0];
            this.selectCharacter(defaultChar.id, false);
        }
    }

    showLoadError(error) {
        this.clearLogs();
        this.addLog('FATAL: UNABLE TO REACH ARK PERSONNEL DATABASE.', 'error');
        if (error?.message) {
            this.addLog(`DETAIL: ${error.message}`, 'warning');
        }
        this.el.charCount.textContent = 'OFFLINE';
        this.el.subjectName.textContent = 'REGISTRY OFFLINE';

        this.el.charList.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'char-empty';
        box.textContent = 'UNABLE TO LOAD NKAS REGISTRY';

        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'btn-retry';
        retry.textContent = 'RETRY CONNECTION';
        retry.addEventListener('click', async () => {
            retry.disabled = true;
            retry.textContent = 'RETRYING...';
            try {
                await this.loadRegistry();
            } catch (err) {
                this.showLoadError(err);
            }
        });

        box.appendChild(document.createElement('br'));
        box.appendChild(retry);
        this.el.charList.appendChild(box);
    }

    bindEvents() {
        this.el.charSearch.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.trim().toLowerCase();
            this.applyFilters();
        });

        this.el.btnRandom.addEventListener('click', () => this.selectRandomCharacter());
        this.el.btnRun.addEventListener('click', () => this.runDiagnostic());
        this.el.btnShare.addEventListener('click', () => this.openShareModal());

        this.el.shareModalClose.addEventListener('click', () => this.closeShareModal());
        this.el.shareModal.addEventListener('click', (e) => {
            if (e.target === this.el.shareModal) this.closeShareModal();
        });
        this.el.btnShareCopyImg.addEventListener('click', () => this.copyShareImage());
        this.el.btnShareDownload.addEventListener('click', () => this.downloadShareImage());
        this.el.btnShareCopyText.addEventListener('click', () => this.copyReportText());

        this.el.btnReact.addEventListener('click', () => {
            if (this.renderer.playClickAnimation()) {
                this.sfx.click();
            }
        });

        this.el.btnSkin.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.isScanning) return;
            this.sfx.click();
            this.toggleSkinMenu();
        });

        document.addEventListener('click', (e) => {
            if (
                this.el.skinPicker.classList.contains('open') &&
                !this.el.skinPicker.contains(e.target)
            ) {
                this.closeSkinMenu();
            }
        });

        this.el.btnSfx.addEventListener('click', () => {
            this.sfx.toggle();
            this.updateSfxButton();
        });

        this.el.btnMemes.addEventListener('click', () => {
            this.memesEnabled = !this.memesEnabled;
            safeStorageSet(MEMES_STORAGE_KEY, this.memesEnabled ? 'on' : 'off');
            if (!this.memesEnabled) this.stopMemeOverlay();
            this.sfx.click();
            this.updateMemesButton();
        });

        this.el.btnSceneBg.addEventListener('click', () => this.openBgModal());
        this.el.bgModalClose.addEventListener('click', () => this.closeBgModal());
        this.el.bgModal.addEventListener('click', (e) => {
            if (e.target === this.el.bgModal) this.closeBgModal();
        });
        this.el.bgSearch.addEventListener('input', () => this.filterBgCards());

        this.el.btnAbout.addEventListener('click', () => this.openAboutModal());
        this.el.aboutModalClose.addEventListener('click', () => this.closeAboutModal());
        this.el.aboutModal.addEventListener('click', (e) => {
            if (e.target === this.el.aboutModal) this.closeAboutModal();
        });

        document.addEventListener('keydown', (e) => {
            const modalOpen =
                this.el.bgModal.classList.contains('active') ||
                this.el.aboutModal.classList.contains('active') ||
                this.el.shareModal.classList.contains('active');

            if (e.key === 'Escape') {
                if (this.el.skinPicker.classList.contains('open')) {
                    this.closeSkinMenu();
                    return;
                }
                if (modalOpen) {
                    this.closeBgModal();
                    this.closeAboutModal();
                    this.closeShareModal();
                    return;
                }
            }

            const typing =
                document.activeElement === this.el.charSearch ||
                document.activeElement === this.el.bgSearch;
            if (e.key === '/' && !typing && !modalOpen) {
                e.preventDefault();
                this.el.charSearch.focus();
            } else if ((e.key === 'r' || e.key === 'R') && !typing && !e.ctrlKey && !e.metaKey && !modalOpen) {
                this.selectRandomCharacter();
            }
        });
    }

    updateSfxButton() {
        this.el.btnSfx.textContent = this.sfx.enabled ? 'SFX // ON' : 'SFX // OFF';
        this.el.btnSfx.classList.toggle('muted', !this.sfx.enabled);
    }

    updateMemesButton() {
        this.el.btnMemes.textContent = this.memesEnabled ? 'MEMES // ON' : 'MEMES // OFF';
        this.el.btnMemes.classList.toggle('muted', !this.memesEnabled);
    }

    renderMfgFilters() {
        const keys = ['ALL', 'ELYSION', 'MISSILIS', 'TETRA', 'PILGRIM', 'ABNORMAL', 'CENTRAL_GOV', 'EDEN'];
        this.el.mfgFilters.innerHTML = '';

        keys.forEach(key => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'mfg-pill' + (key === this.activeMfgFilter ? ' active' : '');
            btn.dataset.mfg = key;
            btn.textContent = key === 'ALL' ? 'ALL' : MANUFACTURERS[key].short;
            if (key !== 'ALL') {
                btn.style.setProperty('--pill-accent', MANUFACTURERS[key].color);
                btn.title = MANUFACTURERS[key].label;
            }
            btn.addEventListener('click', () => {
                this.sfx.click();
                this.activeMfgFilter = key;
                this.el.mfgFilters.querySelectorAll('.mfg-pill').forEach(p => {
                    p.classList.toggle('active', p.dataset.mfg === key);
                });
                this.applyFilters();
            });
            this.el.mfgFilters.appendChild(btn);
        });
    }

    applyFilters() {
        const q = this.searchQuery;
        this.filteredCharacters = this.characters.filter(c => {
            const mfgMatch = this.activeMfgFilter === 'ALL' || c.manufacturerKey === this.activeMfgFilter;
            if (!mfgMatch) return false;
            if (!q) return true;
            return (
                c.displayName.toLowerCase().includes(q) ||
                c.squad.toLowerCase().includes(q) ||
                c.id.toLowerCase().includes(q)
            );
        });

        this.el.charCount.textContent = `${String(this.filteredCharacters.length).padStart(3, '0')} / ${this.characters.length}`;
        this.renderCharacterList(this.filteredCharacters);
    }

    renderCharacterList(chars) {
        const frag = document.createDocumentFragment();

        if (chars.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'char-empty';
            empty.textContent = 'NO MATCHING SUBJECTS';
            frag.appendChild(empty);
        } else {
            chars.forEach(char => {
                const item = document.createElement('button');
                item.type = 'button';
                item.className = 'char-item';
                if (this.currentCharacter?.id === char.id) item.classList.add('active');
                item.dataset.id = char.id;

                const mfg = MANUFACTURERS[char.manufacturerKey];
                if (mfg) item.style.setProperty('--row-accent', mfg.color);

                const img = document.createElement('img');
                img.className = 'char-thumb';
                img.loading = 'lazy';
                img.decoding = 'async';
                img.alt = '';
                img.src = `${NKAS_THUMB_BASE}/si_${char.id}_s.png`;
                img.onerror = () => img.classList.add('broken');

                const meta = document.createElement('div');
                meta.className = 'char-meta';

                const name = document.createElement('span');
                name.className = 'char-name';
                name.textContent = char.displayName;

                const sub = document.createElement('span');
                sub.className = 'char-sub';
                sub.textContent = `${mfg ? mfg.short : 'UNK'} // ${char.squad}`;

                meta.append(name, sub);
                item.append(img, meta);
                item.addEventListener('click', () => this.selectCharacter(char.id, true));
                frag.appendChild(item);
            });
        }

        this.el.charList.innerHTML = '';
        this.el.charList.appendChild(frag);
    }

    selectRandomCharacter() {
        if (this.isScanning) return;
        const pool = this.filteredCharacters.length > 0 ? this.filteredCharacters : this.characters;
        if (pool.length === 0) return;

        let pick = pool[Math.floor(Math.random() * pool.length)];
        if (pool.length > 1 && pick.id === this.currentCharacter?.id) {
            pick = pool[(pool.indexOf(pick) + 1) % pool.length];
        }

        this.selectCharacter(pick.id, true);
        const row = this.el.charList.querySelector(`.char-item[data-id="${pick.id}"]`);
        row?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    selectCharacter(id, withSound = true) {
        if (this.isScanning) return;
        const char = this.characters.find(c => c.id === id);
        if (!char) return;

        if (withSound) this.sfx.select();
        this.currentCharacter = char;
        this.activeSkinId = char.id;
        this.activeSkinLabel = null;
        this.lastReport = null;

        this.el.charList.querySelectorAll('.char-item').forEach(el => {
            el.classList.toggle('active', el.dataset.id === id);
        });

        this.renderer.renderCharacter(char);
        this.el.subjectName.textContent = char.displayName;
        this.el.subjectId.textContent = `ID // ${char.id.toUpperCase()}`;
        this.updateSkinPicker(char);

        const mfg = MANUFACTURERS[char.manufacturerKey];
        this.el.outMfg.textContent = char.manufacturer;
        this.el.outSquad.textContent = char.squad;
        this.el.mfgCard.style.setProperty('--mfg-accent', mfg ? mfg.color : '#8a8f98');

        if (mfg) {
            this.el.mfgIcon.src = mfg.icon;
            this.el.mfgIcon.style.display = 'block';
        } else {
            this.el.mfgIcon.style.display = 'none';
        }

        this.resetAnalysisUI(char);
    }

    resetAnalysisUI(char) {
        this.scanner.stop(true);
        this.stopMemeOverlay();
        this.el.progressRow.classList.remove('visible');
        this.el.progressFill.style.width = '0%';
        this.el.progressText.textContent = '00%';

        this.el.outDaily.textContent = '--.-- L';
        this.el.outDaily.classList.remove('has-result');
        this.el.outTier.textContent = 'STANDBY';
        this.el.outTier.className = 'tier-badge';
        this.el.outConf.textContent = '--.-%';
        this.el.outRange.textContent = '--';

        this.el.btnShare.disabled = true;
        this.el.btnShare.classList.remove('is-ready', 'is-attention');
        this.clearLogs();

        if (char.restricted || char.specialTerminalMessage) {
            this.el.terminalEl.classList.add('is-restricted');
            this.el.btnRun.classList.add('is-denied');
            this.addLog('ACCESS RESTRICTED // CENTRAL GOVERNMENT BLOCK', 'error');
            this.addLog(char.specialTerminalMessage, 'error');
            this.el.btnRun.disabled = true;
            this.el.btnRun.textContent = 'ACCESS DENIED';
        } else {
            this.el.terminalEl.classList.remove('is-restricted');
            this.el.btnRun.classList.remove('is-denied');
            this.addLog(`SUBJECT LOADED: ${char.displayName.toUpperCase()} [${char.id.toUpperCase()}]`);
            this.addLog('READY. AWAITING DIAGNOSTIC COMMAND.');
            this.el.btnRun.disabled = false;
            this.el.btnRun.textContent = 'RUN DIAGNOSTIC';
        }
    }

    pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    addLog(msg, type = 'normal') {
        const li = document.createElement('li');
        if (type !== 'normal') li.classList.add(type);

        const prefix = document.createElement('span');
        prefix.className = 'log-prefix';
        prefix.textContent =
            type === 'error' ? '!' :
            type.startsWith('ceo-') ? '>>' :
            type === 'warning' ? '*' : '>';

        const text = document.createElement('span');
        text.textContent = msg;

        li.append(prefix, text);
        this.el.terminalLog.appendChild(li);
        this.el.terminalLog.parentElement.scrollTop = this.el.terminalLog.parentElement.scrollHeight;
    }

    clearLogs() {
        this.el.terminalLog.innerHTML = '';
    }

    playMemeOverlay(memeKey = 'mustang', withVineBoom = true) {
        if (!this.memesEnabled) return;
        const entry = MEME_ASSETS[memeKey] || MEME_ASSETS.mustang;
        const src = Array.isArray(entry) ? this.pick(entry) : entry;
        const token = ++this.memeToken;

        this.stopMemeOverlay(false);

        const startAnim = () => {
            if (token !== this.memeToken || !this.memesEnabled) return;
            this.el.memeImage.src = src;
            this.el.memeOverlay.classList.add('active');

            if (withVineBoom) this.sfx.playVineBoom();

            gsap.set(this.el.memeOverlay, { opacity: 0 });
            gsap.set(this.el.memeImage, { scale: 0.28 });

            this.memeTimeline = gsap.timeline({
                onComplete: () => this.stopMemeOverlay()
            });

            this.memeTimeline
                .to(this.el.memeOverlay, { opacity: 0.94, duration: 0.75, ease: 'power2.out' }, 0)
                .to(this.el.memeImage, { scale: 1.0, duration: 1.0, ease: 'power2.out' }, 0)
                .to(this.el.memeImage, { scale: 1.05, duration: 0.6, ease: 'none' }, 1.0)
                .to(this.el.memeOverlay, { opacity: 0, duration: 0.65, ease: 'power2.in' }, 1.6)
                .to(this.el.memeImage, { scale: 1.1, duration: 0.65, ease: 'power2.in' }, 1.6);
        };

        // Preload before animating so the previous meme never ghost-flashes during network load
        const pre = new Image();
        pre.onload = () => {
            if (typeof pre.decode === 'function') {
                pre.decode().then(startAnim, startAnim);
            } else {
                startAnim();
            }
        };
        pre.src = src;
    }

    stopMemeOverlay(invalidate = true) {
        if (invalidate) this.memeToken++;
        if (this.memeTimeline) {
            this.memeTimeline.kill();
            this.memeTimeline = null;
        }
        gsap.set(this.el.memeOverlay, { opacity: 0 });
        this.el.memeOverlay.classList.remove('active');
        this.el.memeImage.removeAttribute('src');
    }

    pickCeoEvent(char) {
        const customSpec = DIAGNOSTIC_POOLS.characterEvents?.[char.id];
        if (customSpec?.events?.length) {
            if (Math.random() < (customSpec.chance ?? 0.85)) {
                return this.pick(customSpec.events);
            }
            if (customSpec.exclusive) return null;
        }

        const mfgKey = char.manufacturerKey;
        const boostedMeme = MUSTANG_MEME_BOOST_IDS.has(char.id);
        const bigThree = mfgKey === 'MISSILIS' || mfgKey === 'TETRA' || mfgKey === 'ELYSION';
        const isPilgrim = mfgKey === 'PILGRIM';

        const chance = boostedMeme ? 0.92 : (bigThree ? 0.82 : (isPilgrim ? 0.34 : 0.28));
        if (Math.random() > chance) return null;

        const rawPool = bigThree
            ? DIAGNOSTIC_POOLS.ceoEvents[mfgKey]
            : (isPilgrim ? DIAGNOSTIC_POOLS.ceoEvents.PILGRIM : DIAGNOSTIC_POOLS.ceoEvents.OTHER);
        if (!rawPool) return null;

        const pool = rawPool.filter(ev => {
            if (ev.goddessOnly && !char.isGoddessPioneer) return false;
            if (ev.excludeLiliweiss && char.isLiliweiss) return false;
            return true;
        });
        if (pool.length === 0) return null;

        let chosen = null;

        if (boostedMeme && mfgKey === 'TETRA') {
            const memeEvents = pool.filter(ev => ev.replies.some(r => r.meme === 'mustang'));
            if (memeEvents.length > 0 && Math.random() < 0.46) {
                chosen = this.pick(memeEvents);
            }
        } else if (isPilgrim) {
            const andersenEvents = pool.filter(ev => ev.replies.some(r => r.style === 'ceo-andersen'));
            if (andersenEvents.length > 0 && Math.random() < (char.isGoddessPioneer ? 0.68 : 0.45)) {
                chosen = this.pick(andersenEvents);
            }
        }

        if (!chosen) chosen = this.pick(pool);

        const hasAndersen = chosen.replies.some(r => r.style === 'ceo-andersen');
        const hasLiliweiss = chosen.replies.some(r => r.style === 'ceo-liliweiss');
        if (char.isGoddessPioneer && hasAndersen && !hasLiliweiss && Math.random() < 0.55) {
            const lastDelay = Math.max(...chosen.replies.map(r => r.delay));
            const cameos = char.isLiliweiss
                ? DIAGNOSTIC_POOLS.liliweissCameos.filter(line => !line.includes("my girl"))
                : DIAGNOSTIC_POOLS.liliweissCameos;
            return {
                ...chosen,
                replies: [
                    ...chosen.replies,
                    {
                        text: this.pick(cameos),
                        style: 'ceo-liliweiss',
                        delay: lastDelay + 0.46
                    }
                ]
            };
        }

        return chosen;
    }

    runDiagnostic() {
        if (!this.currentCharacter || !this.calculator || this.isScanning) return;

        this.isScanning = true;
        this.closeSkinMenu();
        if (this.activeTimeline) {
            this.activeTimeline.kill();
            this.activeTimeline = null;
        }
        this.stopMemeOverlay();
        this.lastReport = null;
        this.el.btnShare.disabled = true;
        this.el.btnShare.classList.remove('is-ready', 'is-attention');
        this.el.btnRun.disabled = true;
        this.el.btnRun.textContent = 'SCANNING...';
        this.clearLogs();

        this.sfx.scanStart();
        this.renderer.playClickAnimation();
        this.scanner.start(this.currentCharacter.id);

        this.el.progressRow.classList.add('visible');
        this.el.progressFill.style.width = '0%';
        this.el.progressText.textContent = '00%';

        const char = this.currentCharacter;
        const result = this.calculator.runDiagnostic(char);
        const ceoEvent = this.pickCeoEvent(char);
        const ceoHasMeme = Boolean(ceoEvent?.replies?.some(r => r.meme));

        const isTitan = char.isElegg || char.isAnis || char.isRapunzel;
        const milkoffThreshold = char.isAnis && !char.isAnisStar && char.id === 'c012_00' ? 12.2 : 15.0;
        const milkoffTriggered =
            !ceoHasMeme &&
            !result.isAnomaly &&
            isTitan &&
            result.output >= milkoffThreshold &&
            Math.random() < 0.24;

        let rivalryTriggered = false;
        let rivalryLine = this.pick(DIAGNOSTIC_POOLS.measure);
        let rivalryHudLabel = null;
        let rivalryHudMode = 'outlier';
        let rivalryFollowUp = null;
        let rivalryMeme = null;

        if (milkoffTriggered) {
            const titanKey = char.isRapunzel ? 'rapunzel' : (char.isAnis ? 'anis' : 'elegg');
            rivalryTriggered = true;
            rivalryLine = DIAGNOSTIC_POOLS.milkoffAlerts[titanKey];
            rivalryHudLabel = 'SHOWDOWN // INSANE_MILKOFF';
            rivalryHudMode = 'alert';
            rivalryMeme = 'milkoff';
            rivalryFollowUp = [
                {
                    text: this.pick(DIAGNOSTIC_POOLS.milkoffAdmin),
                    style: 'ceo-admin',
                    delay: 0.34
                }
            ];
        } else if (char.isElegg) {
            rivalryTriggered = true;
            rivalryLine = this.pick(DIAGNOSTIC_POOLS.eleggSelf);
            rivalryHudLabel = 'PRIMARY // ELEGG_BASELINE';
            if (!ceoHasMeme && Math.random() < 0.36) rivalryMeme = 'elegg';
        } else if (char.isAnisStar) {
            rivalryTriggered = true;
            rivalryLine = this.pick(DIAGNOSTIC_POOLS.anisStarSelf);
            rivalryHudLabel = 'ARCH-NEMESIS // STAR_ANOMALY';
            if (!ceoHasMeme && Math.random() < 0.38) rivalryMeme = 'anis';
            rivalryFollowUp = [
                {
                    text: 'ADMIN OVERRIDE: RESULTS LOGGED UNDER PROTEST. ELEGG STILL FAVORITE.',
                    style: 'warning',
                    delay: 0.28
                }
            ];
        } else if (char.isAnis) {
            rivalryTriggered = true;
            rivalryLine = this.pick(DIAGNOSTIC_POOLS.anisSelf);
            rivalryHudLabel = 'RIVALRY // ANIS_CLASS';
            if (!ceoHasMeme && Math.random() < 0.36) rivalryMeme = 'anis';
        } else if (char.isRapunzel) {
            rivalryTriggered = true;
            rivalryLine = this.pick(DIAGNOSTIC_POOLS.rapunzelSelf);
            rivalryHudLabel = 'NEW CONTENDER // SURFACE_ANOMALY';
            if (!ceoHasMeme && Math.random() < 0.36) rivalryMeme = 'rapunzel';
        } else if (char.isLevi) {
            rivalryTriggered = true;
            rivalryLine = this.pick(DIAGNOSTIC_POOLS.leviSelf);
            rivalryHudLabel = 'ALERT // FLAT_SURFACE';
            rivalryHudMode = 'alert';
            if (!ceoHasMeme && !result.isAnomaly && Math.random() < 0.47) rivalryMeme = 'levi';
        } else if (Math.random() < 0.5) {
            rivalryTriggered = true;
            const useAnisRef = Math.random() < 0.35;
            rivalryLine = this.pick(useAnisRef ? DIAGNOSTIC_POOLS.anisCompare : DIAGNOSTIC_POOLS.eleggCompare);
            rivalryHudLabel = useAnisRef ? 'REF // ELEGG_VS_ANIS' : 'REF // ELEGG_BENCHMARK';
        }

        const mfgQuery = {
            MISSILIS: 'QUERYING MISSILIS INDUSTRY ARCHIVES...',
            TETRA: 'CONNECTING TO TETRA LINE DATABASE...',
            ELYSION: 'ACCESSING ELYSION MEDICAL RECORDS...',
            PILGRIM: 'SCANNING SURFACE RECON CACHE...',
            ABNORMAL: 'DECODING NON-STANDARD BIO-SIGNATURE...',
            CENTRAL_GOV: 'ACCESSING CENTRAL GOVERNMENT CLEARANCE ARCHIVES...',
            EDEN: 'INTERCEPTING EDEN ENCRYPTED TELEMETRY...'
        }[char.manufacturerKey] || 'CROSS-CHECKING MANUFACTURER RECORDS...';

        const stages = [
            { p: 8,  t: 0.0,  msg: this.pick(DIAGNOSTIC_POOLS.init) },
            { p: 18, t: 0.45, msg: mfgQuery },
            { p: 28, t: 0.9,  msg: this.pick(DIAGNOSTIC_POOLS.identify) },
            {
                p: 38,
                t: 1.4,
                msg: ceoEvent
                    ? ceoEvent.header
                    : (char.manufacturerKey === 'PILGRIM'
                        ? 'NO ARK MANUFACTURER RECORD // SURFACE TELEMETRY ONLY.'
                        : 'MANUFACTURER PARAMETERS VERIFIED.'),
                replies: ceoEvent ? ceoEvent.replies : null,
                type: ceoEvent ? ceoEvent.headerType : 'normal',
                hudAlert: ceoEvent ? ceoEvent.hud : null
            },
            { p: 52, t: 3.15, msg: this.pick(DIAGNOSTIC_POOLS.measure) },
            {
                p: 64,
                t: 3.6,
                msg: result.isAnomaly
                    ? 'SENSOR CALIBRATION DRIFT // ANOMALOUS RANGE OVERRIDE!'
                    : this.pick(DIAGNOSTIC_POOLS.calc),
                type: result.isAnomaly ? 'error' : 'normal',
                hudAlert: result.isAnomaly ? { mode: 'alert', label: 'ANOMALY // SENSOR_DRIFT' } : null
            },
            {
                p: 76,
                t: 4.05,
                msg: rivalryLine,
                replies: rivalryFollowUp,
                meme: rivalryMeme,
                type: milkoffTriggered ? 'error' : (rivalryTriggered ? 'warning' : 'normal'),
                hudAlert: rivalryHudLabel ? { mode: rivalryHudMode, label: rivalryHudLabel } : null
            },
            { p: 88, t: 4.65, msg: this.pick(DIAGNOSTIC_POOLS.humorous), type: 'warning' },
            { p: 96, t: 5.1,  msg: 'COMPILING CENTRAL GOVERNMENT REPORT...' },
            { p: 100, t: 5.45, msg: 'DIAGNOSTIC COMPLETE.', type: 'success' }
        ];

        let highlightQuote = null;
        if (milkoffTriggered && rivalryFollowUp?.[0]) {
            highlightQuote = { text: rivalryFollowUp[0].text, style: rivalryFollowUp[0].style };
        } else if (ceoEvent?.replies?.length) {
            const replies = ceoEvent.replies;
            const joined = replies.map(r => r.text).join('  //  ');
            if (replies.length > 1 && joined.length <= 104) {
                highlightQuote = { text: joined, style: replies[0].style };
            } else {
                const picked = replies[replies.length - 1];
                highlightQuote = { text: picked.text, style: picked.style };
            }
        } else if (result.isAnomaly) {
            highlightQuote = {
                text: 'SENSOR CALIBRATION DRIFT // ANOMALOUS RANGE OVERRIDE!',
                style: 'error'
            };
        } else if (rivalryTriggered) {
            highlightQuote = { text: rivalryLine, style: 'warning' };
        }

        const progressState = { value: 0 };
        let memePlayedThisRun = false;
        const tl = gsap.timeline({
            onComplete: () => this.finalizeDiagnostic(result, rivalryTriggered, milkoffTriggered, highlightQuote)
        });
        this.activeTimeline = tl;

        stages.forEach((stage, i) => {
            const prevTime = i === 0 ? 0 : stages[i - 1].t;
            const dur = Math.max(0.15, stage.t - prevTime);

            tl.to(progressState, {
                value: stage.p,
                duration: dur,
                ease: 'power1.out',
                onStart: () => {
                    this.addLog(stage.msg, stage.type || 'normal');
                    const showMeme = Boolean(stage.meme && this.memesEnabled && !memePlayedThisRun);
                    if (showMeme) {
                        memePlayedThisRun = true;
                        this.playMemeOverlay(stage.meme, true);
                    }
                    if (stage.hudAlert) {
                        this.scanner.triggerAlert(stage.hudAlert.mode, stage.hudAlert.label);
                        if (!showMeme) this.sfx.alert();
                    } else if (!showMeme) {
                        this.sfx.scanTick();
                    }
                },
                onUpdate: () => {
                    const pct = Math.round(progressState.value);
                    this.el.progressFill.style.width = `${pct}%`;
                    this.el.progressText.textContent = `${String(pct).padStart(2, '0')}%`;
                }
            }, stage.t);

            if (stage.replies) {
                stage.replies.forEach(reply => {
                    tl.call(() => {
                        this.addLog(reply.text, reply.style);
                        const triggerMeme = Boolean(reply.meme && this.memesEnabled && !memePlayedThisRun);
                        if (triggerMeme) {
                            memePlayedThisRun = true;
                            this.playMemeOverlay(reply.meme, Boolean(reply.vineBoom));
                        } else {
                            this.sfx.alert();
                        }
                    }, null, stage.t + reply.delay);
                });
            }
        });
    }

    finalizeDiagnostic(result, eleggTriggered, milkoffTriggered = false, highlightQuote = null) {
        const char = this.currentCharacter;

        this.scanner.stop(false);
        this.sfx.complete();

        this.el.outDaily.classList.add('has-result');
        const counter = { val: 0 };

        gsap.to(counter, {
            val: result.output,
            duration: 0.95,
            ease: 'expo.out',
            onUpdate: () => {
                this.el.outDaily.textContent = `${counter.val.toFixed(2)} L`;
            },
            onComplete: () => {
                this.el.outDaily.textContent = result.outputStr;
                if (result.displayUnitSuffix) {
                    const tag = document.createElement('span');
                    tag.className = 'oil-tag';
                    tag.textContent = result.displayUnitSuffix;
                    this.el.outDaily.appendChild(tag);
                }
                this.el.outConf.textContent = result.confidenceStr;
                this.el.outRange.textContent = result.rangeStr;
                this.el.outTier.textContent = result.tier;
                this.el.outTier.className = `tier-badge ${result.tierClass}`;

                let extra = '';
                if (milkoffTriggered) {
                    extra = '3-WAY MILKOFF SHOWDOWN SCHEDULED AT COMMAND CENTER. ';
                } else if (char.isAnisStar) {
                    extra = 'ELEGG THRONE CONTESTED (ADMIN DENIAL STILL IN EFFECT). ';
                } else if (char.isAnis) {
                    extra = 'HIGH-PRESSURE SODA RESERVE CONFIRMED. ';
                } else if (char.isRapunzel) {
                    extra = 'NEW SURFACE CONTENDER REGISTERED ON LEADERBOARD. ';
                } else if (char.isLevi) {
                    extra = 'ONLY ONE REFUSED TO NAP HERE ("FLAT. HARD."). ';
                } else if (eleggTriggered && !char.isElegg) {
                    extra = 'ELEGG REMAINS STATISTICAL OUTLIER. ';
                }
                this.addLog(`NOTE: ${extra}${result.notes}`, 'success');

                const quote = highlightQuote || {
                    text: `${extra}${result.notes}`.trim(),
                    style: 'success'
                };
                this.lastReport = { char, result, quote };
                this.isScanning = false;
                this.el.btnRun.disabled = false;
                this.el.btnRun.textContent = 'RUN DIAGNOSTIC';
                this.el.btnShare.disabled = false;
                this.el.btnShare.classList.remove('is-ready', 'is-attention');
                void this.el.btnShare.offsetWidth;
                this.el.btnShare.classList.add('is-ready', 'is-attention');
            }
        });
    }

    async openShareModal() {
        if (!this.lastReport) return;
        this.el.btnShare.classList.remove('is-attention');
        this.sfx.click();

        const token = ++this.shareRenderToken;
        this.shareBlob = null;
        this.el.sharePreviewImg.classList.remove('ready');
        this.el.shareLoading.textContent = 'RENDERING SHARE CARD...';
        this.el.shareLoading.classList.remove('hidden');
        this.el.btnShareCopyImg.disabled = true;
        this.el.btnShareDownload.disabled = true;
        this.el.btnShareCopyImg.textContent = 'COPY IMAGE';
        this.el.btnShareDownload.textContent = 'DOWNLOAD PNG';
        this.el.btnShareCopyText.textContent = 'COPY TEXT';
        this.el.shareModal.classList.add('active');

        const { char, result, quote } = this.lastReport;
        const shareChar = this.activeSkinId && this.activeSkinId !== char.id
            ? { ...char, id: this.activeSkinId }
            : char;
        const frame = this.renderer.captureFrame();

        try {
            const { blob } = await renderShareCard({
                character: shareChar,
                result,
                currentBg: this.currentBg,
                quote,
                frame
            });
            if (token !== this.shareRenderToken) return;

            if (this.shareObjectUrl) URL.revokeObjectURL(this.shareObjectUrl);
            this.shareBlob = blob;
            this.shareObjectUrl = URL.createObjectURL(blob);

            this.el.sharePreviewImg.onload = () => {
                if (token !== this.shareRenderToken) return;
                this.el.sharePreviewImg.classList.add('ready');
                this.el.shareLoading.classList.add('hidden');
            };
            this.el.sharePreviewImg.src = this.shareObjectUrl;
            this.el.btnShareCopyImg.disabled = false;
            this.el.btnShareDownload.disabled = false;
        } catch (err) {
            if (token !== this.shareRenderToken) return;
            console.error('Share card render failed:', err);
            this.el.shareLoading.textContent = 'RENDER FAILED // USE COPY TEXT';
        }
    }

    closeShareModal() {
        this.shareRenderToken++;
        this.el.shareModal.classList.remove('active');
    }

    async copyShareImage() {
        if (!this.shareBlob) return;
        const btn = this.el.btnShareCopyImg;

        if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') {
            btn.textContent = 'USE DOWNLOAD PNG';
            setTimeout(() => { btn.textContent = 'COPY IMAGE'; }, 1800);
            return;
        }

        try {
            await navigator.clipboard.write([
                new ClipboardItem({ 'image/png': this.shareBlob })
            ]);
            this.sfx.click();
            btn.textContent = 'COPIED IMAGE!';
            setTimeout(() => {
                if (btn.textContent === 'COPIED IMAGE!') btn.textContent = 'COPY IMAGE';
            }, 1600);
        } catch {
            btn.textContent = 'USE DOWNLOAD PNG';
            setTimeout(() => {
                if (btn.textContent === 'USE DOWNLOAD PNG') btn.textContent = 'COPY IMAGE';
            }, 1800);
        }
    }

    downloadShareImage() {
        if (!this.shareObjectUrl || !this.lastReport) return;
        const { char } = this.lastReport;
        const slug = char.displayName
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || char.id;

        const a = document.createElement('a');
        a.href = this.shareObjectUrl;
        a.download = `nikke-milk-${slug}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();

        this.sfx.click();
        const btn = this.el.btnShareDownload;
        btn.textContent = 'SAVED PNG!';
        setTimeout(() => {
            if (btn.textContent === 'SAVED PNG!') btn.textContent = 'DOWNLOAD PNG';
        }, 1500);
    }

    async copyReportText() {
        if (!this.lastReport) return;
        const { char, result } = this.lastReport;
        const yieldLine = result.displayUnitSuffix
            ? `${result.outputStr} (${result.displayUnitSuffix})`
            : result.outputStr;
        const text = [
            `[CENTRAL GOVERNMENT // PRODUCTION REPORT]`,
            `SUBJECT: ${char.displayName} (${char.id.toUpperCase()})`,
            `UNIT: ${char.manufacturer} / ${char.squad}`,
            `DAILY YIELD: ${yieldLine} [${result.tier}]`,
            `CONFIDENCE: ${result.confidenceStr} (${result.rangeStr})`
        ].join('\n');

        try {
            await navigator.clipboard.writeText(text);
            this.sfx.click();
            const btn = this.el.btnShareCopyText;
            btn.textContent = 'COPIED!';
            setTimeout(() => {
                if (btn.textContent === 'COPIED!') btn.textContent = 'COPY TEXT';
            }, 1500);
        } catch {
            this.addLog('CLIPBOARD ACCESS UNAVAILABLE.', 'warning');
        }
    }

    sortBackgrounds(list) {
        const suffixRank = (f) => {
            const stem = f.replace(/\.[^.]+$/, '');
            const m = stem.match(/_(day|d|sunset|s|night|n|on|off)$/i);
            if (!m) return 0;
            const map = { d: 1, day: 1, s: 2, sunset: 2, n: 3, night: 3, on: 1, off: 2 };
            return map[m[1].toLowerCase()] || 4;
        };
        const base = f => f
            .replace(/\.[^.]+$/, '')
            .replace(/_(day|d|sunset|s|night|n|on|off)$/i, '')
            .toLowerCase();

        return list.sort((a, b) => {
            const diff = base(a).localeCompare(base(b));
            if (diff !== 0) return diff;
            const rankDiff = suffixRank(a) - suffixRank(b);
            return rankDiff !== 0 ? rankDiff : a.localeCompare(b);
        });
    }

    formatSceneName(filename) {
        if (!filename) return 'TRANSPARENT';
        let stem = filename.replace(/\.[^.]+$/, '');
        let tag = '';

        const tagMatch = stem.match(/_(day|d|sunset|s|night|n|on|off)$/i);
        if (tagMatch) {
            const tagMap = {
                d: 'DAY',
                day: 'DAY',
                s: 'SUNSET',
                sunset: 'SUNSET',
                n: 'NIGHT',
                night: 'NIGHT',
                on: 'ON',
                off: 'OFF'
            };
            tag = tagMap[tagMatch[1].toLowerCase()] || '';
            stem = stem.slice(0, -tagMatch[0].length);
        }

        let name = stem
            .replace(/[_-]+/g, ' ')
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/\s+/g, ' ')
            .trim();

        name = name.replace(/\s*(\d+)$/, (_, num) => {
            const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
            return ' ' + (roman[parseInt(num, 10) - 1] || num);
        });

        name = name.replace(/\b[a-z]/g, ch => ch.toUpperCase());
        return tag ? `${name} · ${tag}` : name;
    }

    applySceneBackground(filename, persist = true) {
        this.currentBg = filename;
        if (persist) safeStorageSet(SCENE_STORAGE_KEY, filename);

        if (!filename) {
            this.el.sceneBg.style.backgroundImage = 'none';
            this.el.sceneBg.classList.add('is-empty');
            this.el.sceneBgThumb.style.backgroundImage = 'none';
            this.el.sceneBgName.textContent = 'TRANSPARENT';
            return;
        }

        const url = `url('./assets/backgrounds/${filename}')`;
        this.el.sceneBg.style.backgroundImage = url;
        this.el.sceneBg.classList.remove('is-empty');
        this.el.sceneBgThumb.style.backgroundImage = url;
        this.el.sceneBgName.textContent = this.formatSceneName(filename);
    }

    buildBgModalOnce() {
        if (this.bgModalBuilt) return;
        this.bgModalBuilt = true;

        const frag = document.createDocumentFragment();
        const entries = ['', ...this.sortedBackgrounds];

        entries.forEach(bg => {
            const label = this.formatSceneName(bg);
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'bg-card';
            card.dataset.bg = bg;
            card.dataset.search = `${label} ${bg}`.toLowerCase();

            const media = document.createElement('div');
            media.className = 'bg-thumb-wrap';

            if (bg) {
                const img = document.createElement('img');
                img.className = 'bg-thumb';
                img.loading = 'lazy';
                img.decoding = 'async';
                img.alt = label;
                img.src = `./assets/backgrounds/${bg}`;
                media.appendChild(img);
            } else {
                media.classList.add('is-none');
                media.textContent = 'NO BACKDROP';
            }

            const name = document.createElement('div');
            name.className = 'bg-name';
            name.textContent = label;

            card.append(media, name);
            card.addEventListener('click', () => {
                this.sfx.click();
                this.applySceneBackground(bg);
                this.closeBgModal();
            });

            frag.appendChild(card);
        });

        this.el.bgGrid.innerHTML = '';
        this.el.bgGrid.appendChild(frag);
    }

    filterBgCards() {
        const query = this.el.bgSearch.value.trim().toLowerCase();
        const cards = this.el.bgGrid.querySelectorAll('.bg-card');
        let visible = 0;

        cards.forEach(card => {
            const match = !query || card.dataset.search.includes(query);
            card.hidden = !match;
            if (match) visible++;
        });

        this.el.bgCount.textContent = `${String(visible).padStart(2, '0')} / ${cards.length} SCENES`;
    }

    openBgModal() {
        this.sfx.click();
        this.buildBgModalOnce();
        this.el.bgSearch.value = '';
        this.filterBgCards();
        this.el.bgGrid.querySelectorAll('.bg-card').forEach(card => {
            card.classList.toggle('selected', card.dataset.bg === this.currentBg);
        });
        this.el.bgModal.classList.add('active');
    }

    closeBgModal() {
        this.el.bgModal.classList.remove('active');
    }

    openAboutModal() {
        this.sfx.click();
        this.el.aboutModal.classList.add('active');
    }

    closeAboutModal() {
        this.el.aboutModal.classList.remove('active');
    }

    getSkinsForCharacter(char) {
        if (!char?.id || !this.skinCatalog.size) return [];
        const prefix = char.id.split('_')[0];
        const skins = this.skinCatalog.get(prefix);
        if (!skins || skins.length <= 1) return [];
        return skins;
    }

    toggleSkinMenu() {
        const isOpen = this.el.skinPicker.classList.toggle('open');
        this.el.btnSkin.setAttribute('aria-expanded', String(isOpen));
    }

    closeSkinMenu() {
        this.el.skinPicker.classList.remove('open');
        this.el.btnSkin.setAttribute('aria-expanded', 'false');
    }

    updateSkinPicker(char) {
        this.closeSkinMenu();
        const skins = this.getSkinsForCharacter(char);

        if (skins.length <= 1) {
            this.el.skinPicker.hidden = true;
            this.el.skinMenu.innerHTML = '';
            return;
        }

        this.el.skinPicker.hidden = false;
        const activeId = this.activeSkinId || char.id;
        let activeIdx = skins.findIndex(s => s.id === activeId);
        if (activeIdx === -1) activeIdx = 0;

        this.el.skinCount.textContent = `${activeIdx + 1}/${skins.length}`;
        this.el.skinName.textContent = skins[activeIdx].label.toUpperCase();

        const frag = document.createDocumentFragment();
        skins.forEach((skin) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'skin-option' + (skin.id === skins[activeIdx].id ? ' active' : '');
            btn.role = 'option';
            btn.dataset.skinId = skin.id;

            const thumb = document.createElement('img');
            thumb.className = 'skin-thumb';
            thumb.loading = 'lazy';
            thumb.decoding = 'async';
            thumb.alt = '';
            thumb.src = `${NKAS_THUMB_BASE}/si_${skin.id}_s.png`;
            thumb.onerror = () => thumb.classList.add('broken');

            const meta = document.createElement('div');
            meta.className = 'skin-opt-meta';

            const name = document.createElement('span');
            name.className = 'skin-opt-name';
            name.textContent = skin.label;

            const sid = document.createElement('span');
            sid.className = 'skin-opt-id';
            sid.textContent = skin.id.toUpperCase();

            meta.append(name, sid);
            btn.append(thumb, meta);
            btn.addEventListener('click', () => this.selectSkin(skin));
            frag.appendChild(btn);
        });

        this.el.skinMenu.innerHTML = '';
        this.el.skinMenu.appendChild(frag);
    }

    selectSkin(skin) {
        this.closeSkinMenu();
        if (!this.currentCharacter || this.isScanning || skin.id === this.activeSkinId) return;

        this.sfx.click();
        this.activeSkinId = skin.id;
        this.activeSkinLabel = skin.isDefault ? null : skin.label;
        this.el.subjectId.textContent = `ID // ${skin.id.toUpperCase()}`;

        const skins = this.getSkinsForCharacter(this.currentCharacter);
        const idx = skins.findIndex(s => s.id === skin.id);
        if (idx !== -1) {
            this.el.skinCount.textContent = `${idx + 1}/${skins.length}`;
            this.el.skinName.textContent = skin.label.toUpperCase();
        }
        this.el.skinMenu.querySelectorAll('.skin-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.skinId === skin.id);
        });

        this.renderer.renderCharacter({ ...this.currentCharacter, id: skin.id });
    }
}

const bootApp = () => {
    new App();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootApp, { once: true });
} else {
    bootApp();
}

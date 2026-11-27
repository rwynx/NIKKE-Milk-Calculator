const STORAGE_KEY = 'nikke_mc_sfx';

function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
}

function safeStorageSet(key, val) {
    try { localStorage.setItem(key, val); } catch {}
}

export class SoundFX {
    constructor() {
        this.ctx = null;
        this.enabled = safeStorageGet(STORAGE_KEY) !== 'off';
        this.vineBoomAudio = null;
        try {
            this.vineBoomAudio = new Audio('./assets/sound/vine-boom.mp3');
            this.vineBoomAudio.preload = 'auto';
            this.vineBoomAudio.volume = 0.26;
        } catch {}
    }

    toggle() {
        this.enabled = !this.enabled;
        safeStorageSet(STORAGE_KEY, this.enabled ? 'on' : 'off');
        if (this.enabled) this.click();
        return this.enabled;
    }

    ensureContext() {
        if (!this.enabled) return null;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return null;
            this.ctx = new AudioCtx();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
        return this.ctx;
    }

    tone(freq, duration, type = 'sine', volume = 0.04, delay = 0) {
        const ctx = this.ensureContext();
        if (!ctx) return;

        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    click() {
        this.tone(860, 0.035, 'triangle', 0.035);
    }

    select() {
        this.tone(520, 0.04, 'triangle', 0.03);
        this.tone(740, 0.045, 'triangle', 0.025, 0.03);
    }

    scanStart() {
        this.tone(320, 0.08, 'sawtooth', 0.025);
        this.tone(640, 0.11, 'triangle', 0.035, 0.06);
    }

    scanTick() {
        this.tone(980, 0.02, 'square', 0.014);
    }

    alert() {
        this.tone(240, 0.09, 'sawtooth', 0.04);
        this.tone(190, 0.12, 'sawtooth', 0.04, 0.1);
    }

    complete() {
        this.tone(587, 0.07, 'triangle', 0.035);
        this.tone(880, 0.12, 'triangle', 0.04, 0.07);
    }

    playVineBoom() {
        if (!this.enabled || !this.vineBoomAudio) return;
        try {
            this.vineBoomAudio.currentTime = 0;
            this.vineBoomAudio.play().catch(() => {});
        } catch {}
    }
}

import { MANUFACTURERS } from './constants.js';

const CARD_W = 1120;
const CARD_H = 960;
const PAD_X = 38;
const FONT_UI = '"HarmonyOS Sans", "SF Pro Display", system-ui, sans-serif';

const TIER_STYLES = {
    'tier-critical': { bg: 'rgba(232, 59, 59, 0.22)', border: '#e83b3b', text: '#ff6b6b' },
    'tier-high':     { bg: 'rgba(255, 100, 20, 0.20)', border: '#ff6414', text: '#ff8a47' },
    'tier-elevated': { bg: 'rgba(200, 241, 53, 0.14)', border: '#c8f135', text: '#c8f135' },
    'tier-standard': { bg: 'rgba(242, 243, 245, 0.12)', border: 'rgba(242, 243, 245, 0.72)', text: '#f2f3f5' },
    'tier-low':      { bg: 'rgba(147, 152, 161, 0.16)', border: '#9398a1', text: '#c0c5ce' }
};

const QUOTE_STYLES = {
    'ceo-syuen':     { bar: '#e83b3b', text: '#ff6b6b' },
    'ceo-mustang':   { bar: '#e8b923', text: '#f4c430' },
    'ceo-ingrid':    { bar: '#e11d5a', text: '#ff5c93' },
    'ceo-enikk':     { bar: '#9ec5ff', text: '#e6f0ff' },
    'ceo-andersen':  { bar: '#c68b59', text: '#e2b485' },
    'ceo-liliweiss': { bar: '#b784f5', text: '#dfc3ff' },
    'ceo-shifty':    { bar: '#38bdf8', text: '#7ee7ff' },
    'ceo-marian':    { bar: '#e06c9f', text: '#f7b8d4' },
    'ceo-no7':       { bar: '#22c55e', text: '#86efac' },
    'ceo-admin':     { bar: '#ff6414', text: '#ff8a47' },
    'error':         { bar: '#e83b3b', text: '#ff6b6b' },
    'warning':       { bar: '#f2b729', text: '#f5c74c' },
    'success':       { bar: '#c8f135', text: '#d8e3b0' }
};

const imageCache = new Map();

function loadImage(src) {
    if (!src) return Promise.resolve(null);
    if (imageCache.has(src)) return imageCache.get(src);

    const promise = new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => {
            imageCache.delete(src);
            resolve(null);
        };
        img.src = src;
    });

    imageCache.set(src, promise);
    return promise;
}

function drawCover(ctx, img, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

function drawDefaultBackdrop(ctx, w, h) {
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, 40, w * 0.5, h * 0.5, w * 0.72);
    grad.addColorStop(0, '#1a1e26');
    grad.addColorStop(1, '#08090c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.032)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 40) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
    }
    for (let y = 0; y <= h; y += 40) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
    }
    ctx.stroke();
}

function fitFontSize(ctx, text, startSize, minSize, maxWidth, weight = 700) {
    let size = startSize;
    while (size > minSize) {
        ctx.font = `${weight} ${size}px ${FONT_UI}`;
        if (ctx.measureText(text).width <= maxWidth) break;
        size -= 2;
    }
    return size;
}

function truncateText(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let lo = 0;
    let hi = text.length;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (ctx.measureText(text.slice(0, mid) + '...').width <= maxWidth) {
            lo = mid;
        } else {
            hi = mid - 1;
        }
    }
    return text.slice(0, Math.max(0, lo)).trimEnd() + '...';
}

function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Failed to encode PNG'));
        }, 'image/png');
    });
}

export async function renderShareCard({ character, result, currentBg, quote, frame }) {
    if (document.fonts?.ready) {
        try { await document.fonts.ready; } catch {}
    }

    const mfg = MANUFACTURERS[character.manufacturerKey] || null;
    const [bgImg, logoImg, mfgImg] = await Promise.all([
        currentBg ? loadImage(`./assets/backgrounds/${currentBg}`) : Promise.resolve(null),
        loadImage('./assets/ui/nikke-logo.png'),
        mfg?.icon ? loadImage(mfg.icon) : Promise.resolve(null)
    ]);

    const canvas = document.createElement('canvas');
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Backdrop
    if (bgImg) {
        drawCover(ctx, bgImg, CARD_W, CARD_H);
        ctx.fillStyle = 'rgba(8, 9, 12, 0.13)';
        ctx.fillRect(0, 0, CARD_W, CARD_H);
    } else {
        drawDefaultBackdrop(ctx, CARD_W, CARD_H);
    }

    // live character frame
    if (frame?.source && frame.width > 0 && frame.height > 0) {
        const scale = CARD_H / frame.height;
        const dw = frame.width * scale;
        const dh = CARD_H;
        const dx = (CARD_W - dw) / 2;
        ctx.drawImage(frame.source, dx, 0, dw, dh);
    }

    const botGrad = ctx.createLinearGradient(0, CARD_H * 0.44, 0, CARD_H);
    botGrad.addColorStop(0.0, 'rgba(8, 9, 12, 0)');
    botGrad.addColorStop(0.36, 'rgba(8, 9, 12, 0.34)');
    botGrad.addColorStop(0.70, 'rgba(8, 9, 12, 0.78)');
    botGrad.addColorStop(1.0, 'rgba(8, 9, 12, 0.96)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, CARD_H * 0.44, CARD_W, CARD_H * 0.56);

    const topGrad = ctx.createLinearGradient(0, 0, 0, 170);
    topGrad.addColorStop(0.0, 'rgba(8, 9, 12, 0.56)');
    topGrad.addColorStop(1.0, 'rgba(8, 9, 12, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, CARD_W, 170);

    // brand lockup
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;

    let brandX = PAD_X;
    const brandY = 30;
    const logoH = 26;
    const brandCenterY = brandY + logoH / 2;
    if (logoImg) {
        const logoW = Math.round(logoImg.naturalWidth * (logoH / logoImg.naturalHeight));
        ctx.drawImage(logoImg, brandX, brandY, logoW, logoH);
        brandX += logoW + 14;
    }

    ctx.fillStyle = '#ff6414';
    ctx.fillRect(brandX, brandCenterY - 11, 2.5, 22);
    brandX += 14;

    ctx.font = `700 18px ${FONT_UI}`;
    ctx.fillStyle = '#f4f5f8';
    ctx.textBaseline = 'alphabetic';
    const titleMetrics = ctx.measureText('MILK CALCULATOR');
    const titleY = typeof titleMetrics.actualBoundingBoxAscent === 'number'
        ? brandCenterY + (titleMetrics.actualBoundingBoxAscent - titleMetrics.actualBoundingBoxDescent) / 2
        : brandCenterY + 6;
    ctx.fillText('MILK CALCULATOR', brandX, titleY);

    const urlY = brandY + 36;
    ctx.textBaseline = 'top';
    ctx.font = `500 17px ${FONT_UI}`;
    ctx.fillStyle = '#b6bcc7';
    const tryPrefix = 'Try at: ';
    ctx.fillText(tryPrefix, PAD_X, urlY);
    const prefixW = ctx.measureText(tryPrefix).width;

    ctx.font = `700 17px ${FONT_UI}`;
    ctx.fillStyle = '#ff7a30';
    ctx.fillText('nikkemilk.rwyn.app', PAD_X + prefixW, urlY);
    ctx.restore();

    // bottom-left stacked metrics
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 2;

    let nameX = PAD_X;
    const nameBaselineY = 760;
    if (mfgImg) {
        const iconBox = 44;
        const iw = mfgImg.naturalWidth || iconBox;
        const ih = mfgImg.naturalHeight || iconBox;
        const sc = Math.min(iconBox / iw, iconBox / ih);
        const dw = iw * sc;
        const dh = ih * sc;
        ctx.drawImage(mfgImg, PAD_X + (iconBox - dw) / 2, nameBaselineY - 38 + (iconBox - dh) / 2, dw, dh);
        nameX = PAD_X + iconBox + 14;
    }

    const subjectText = character.displayName.toUpperCase();
    const maxNameW = CARD_W - nameX - PAD_X;
    const nameSize = fitFontSize(ctx, subjectText, 44, 28, maxNameW, 700);
    ctx.font = `700 ${nameSize}px ${FONT_UI}`;
    ctx.fillStyle = '#f8f9fb';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(truncateText(ctx, subjectText, maxNameW), nameX, nameBaselineY);

    const metaText = `${character.manufacturer.toUpperCase()}  /  ${character.squad.toUpperCase()}  /  ${character.id.toUpperCase()}`;
    ctx.font = `500 15px ${FONT_UI}`;
    ctx.fillStyle = '#b9bfc9';
    ctx.fillText(truncateText(ctx, metaText, CARD_W - PAD_X * 2), PAD_X, 790);

    const yieldText = result.outputStr;
    ctx.font = `700 68px ${FONT_UI}`;
    ctx.fillStyle = '#f8f9fb';
    const yieldBaselineY = 862;
    ctx.fillText(yieldText, PAD_X, yieldBaselineY);
    let yieldW = ctx.measureText(yieldText).width;

    if (result.displayUnitSuffix) {
        ctx.font = `700 24px ${FONT_UI}`;
        ctx.fillStyle = '#f2b729';
        ctx.fillText(result.displayUnitSuffix, PAD_X + yieldW + 12, yieldBaselineY - 2);
        yieldW += 12 + ctx.measureText(result.displayUnitSuffix).width;
    }
    ctx.restore();

    const detailX = PAD_X + yieldW + 24;
    const tierStyle = TIER_STYLES[result.tierClass] || TIER_STYLES['tier-standard'];

    ctx.save();
    ctx.font = `700 13px ${FONT_UI}`;
    const tierLabel = result.tier.toUpperCase();
    const tierTextW = ctx.measureText(tierLabel).width;
    const pillH = 26;
    const pillW = Math.ceil(tierTextW + 24);
    const pillY = 810;

    ctx.fillStyle = tierStyle.bg;
    ctx.fillRect(detailX, pillY, pillW, pillH);
    ctx.strokeStyle = tierStyle.border;
    ctx.lineWidth = 1.25;
    ctx.strokeRect(detailX + 0.5, pillY + 0.5, pillW - 1, pillH - 1);

    ctx.fillStyle = tierStyle.text;
    ctx.textBaseline = 'middle';
    ctx.fillText(tierLabel, detailX + 12, pillY + pillH / 2 + 0.5);

    ctx.font = `500 15px ${FONT_UI}`;
    ctx.fillStyle = '#c8cdd6';
    ctx.textBaseline = 'alphabetic';
    const subMeta = `CONFIDENCE ${result.confidenceStr}   ·   RANGE ${result.rangeStr}`;
    ctx.fillText(truncateText(ctx, subMeta, CARD_W - detailX - PAD_X), detailX, 862);
    ctx.restore();

    const quoteText = (quote?.text || result.notes || '').toUpperCase().trim();
    if (quoteText) {
        const qStyle = QUOTE_STYLES[quote?.style] || QUOTE_STYLES.success;
        const barY = 896;
        const barH = 28;

        ctx.save();
        ctx.fillStyle = qStyle.bar;
        ctx.fillRect(PAD_X, barY, 4, barH);

        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 6;
        ctx.font = `700 15px ${FONT_UI}`;
        ctx.fillStyle = qStyle.text;
        ctx.textBaseline = 'middle';
        const qMaxW = CARD_W - (PAD_X + 16) - PAD_X;
        ctx.fillText(truncateText(ctx, quoteText, qMaxW), PAD_X + 16, barY + barH / 2 + 0.5);
        ctx.restore();
    }

    const blob = await canvasToBlob(canvas);
    return { canvas, blob };
}

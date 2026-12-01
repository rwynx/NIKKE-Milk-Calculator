import {
    NKAS_DATA_URL,
    NKAS_SKINS_URL,
    MANUFACTURERS,
    MANUFACTURER_ALIASES,
    DEFAULT_RESTRICTED_MESSAGE,
    EXTRA_NPCS
} from './constants.js';

export class CharacterLoader {
    constructor() {
        this.baseDataPath = './src/data';
    }

    buildEntry(raw, characterProduction) {
        let spineId = raw.id || '';
        if (!spineId && raw.img && raw.img.startsWith('si_') && raw.img.endsWith('_s')) {
            spineId = raw.img.slice(3, -2);
        }
        if (!spineId) return null;

        const mfgKey = MANUFACTURER_ALIASES[raw.manufacturer] || 'UNKNOWN';
        const mfgInfo = MANUFACTURERS[mfgKey];
        const nameKey = (raw.name || '').trim().toLowerCase();
        const override = characterProduction[spineId] || characterProduction[nameKey] || null;

        const isElegg =
            spineId.startsWith('c500_') ||
            spineId.startsWith('c502_') ||
            nameKey.includes('elegg');
        const isAnis =
            spineId.startsWith('c012_') ||
            spineId.startsWith('c015_') ||
            spineId.startsWith('c017_') ||
            nameKey.startsWith('anis');
        const isAnisStar =
            spineId.startsWith('c017_') ||
            nameKey === 'anis: star';
        const isRapunzel =
            spineId.startsWith('c221_') ||
            spineId.startsWith('c226_') ||
            spineId.startsWith('c473_') ||
            nameKey.includes('rapunzel');
        const isLevi =
            spineId.startsWith('c562_') ||
            nameKey === 'leviathan';
        const isLiliweiss =
            spineId.startsWith('c943_') ||
            nameKey === 'liliweiss';
        const isOilUnit =
            spineId.startsWith('c812_') ||
            spineId.startsWith('c993_') ||
            nameKey === 'pascal' ||
            nameKey === 'mecha shifty';
        const squadKey = (raw.squad || '').trim().toLowerCase();
        const isGoddessPioneer =
            squadKey.includes('pioneer') ||
            squadKey.includes('goddess') ||
            spineId.startsWith('c233_') || // Dorothy
            spineId.startsWith('c234_');   // Dorothy: Serendipity

        let specialTerminalMessage = override?.specialTerminalMessage || '';
        if (!specialTerminalMessage && override?.restricted) {
            specialTerminalMessage = DEFAULT_RESTRICTED_MESSAGE;
        }

        return {
            id: spineId,
            name: raw.name || spineId,
            displayName: raw.name || spineId,
            manufacturerKey: mfgKey,
            manufacturer: mfgInfo ? mfgInfo.label : (raw.manufacturer || 'UNKNOWN'),
            squad: raw.squad || 'UNASSIGNED',
            img: raw.img || `si_${spineId}_s`,
            url: raw.url || '',
            isElegg,
            isAnis,
            isAnisStar,
            isRapunzel,
            isLevi,
            isLiliweiss,
            isOilUnit,
            isGoddessPioneer,
            restricted: Boolean(override?.restricted || specialTerminalMessage),
            specialTerminalMessage
        };
    }

    async loadAllData() {
        const [nkasCharacters, productionRules, characterProduction] = await Promise.all([
            this.fetchJson(NKAS_DATA_URL),
            this.fetchJson(`${this.baseDataPath}/production-rules.json`),
            this.fetchJson(`${this.baseDataPath}/character-production.json`)
        ]);

        const characters = nkasCharacters
            .map(raw => this.buildEntry(raw, characterProduction))
            .filter(Boolean);

        const existingIds = new Set(characters.map(c => c.id));
        EXTRA_NPCS.forEach(npc => {
            if (existingIds.has(npc.id)) return;
            const entry = this.buildEntry(npc, characterProduction);
            if (entry) characters.push(entry);
        });

        return {
            characters,
            productionRules,
            characterProduction
        };
    }

    async loadSkinCatalog() {
        try {
            const raw = await this.fetchJson(NKAS_SKINS_URL);
            const map = new Map();

            Object.entries(raw).forEach(([skinId, fullName]) => {
                if (!skinId || !skinId.startsWith('c')) return;
                const sep = skinId.indexOf('_');
                if (sep === -1) return;
                const prefix = skinId.slice(0, sep);
                const suffixStr = skinId.slice(sep + 1);
                if (!/^\d+$/.test(suffixStr)) return;

                const suffixNum = parseInt(suffixStr, 10);
                let label = String(fullName || skinId).trim();
                if (suffixNum === 0) {
                    label = 'Default';
                } else {
                    const dashIdx = label.indexOf(' - ');
                    if (dashIdx !== -1) {
                        label = label.slice(dashIdx + 3).trim();
                    }
                }

                if (!map.has(prefix)) map.set(prefix, []);
                map.get(prefix).push({
                    id: skinId,
                    label: label || skinId.toUpperCase(),
                    order: suffixNum,
                    isDefault: suffixNum === 0
                });
            });

            map.forEach(list => list.sort((a, b) => a.order - b.order));
            return map;
        } catch {
            return new Map();
        }
    }

    async fetchJson(url) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} fetching ${url}`);
        }
        return response.json();
    }
}

import {
    NKAS_DATA_URL,
    MANUFACTURERS,
    MANUFACTURER_ALIASES,
    DEFAULT_RESTRICTED_MESSAGE
} from './constants.js';

export class CharacterLoader {
    constructor() {
        this.baseDataPath = './src/data';
    }

    async loadAllData() {
        const [nkasCharacters, productionRules, characterProduction] = await Promise.all([
            this.fetchJson(NKAS_DATA_URL),
            this.fetchJson(`${this.baseDataPath}/production-rules.json`),
            this.fetchJson(`${this.baseDataPath}/character-production.json`)
        ]);

        const characters = nkasCharacters
            .map(char => {
                let spineId = '';
                if (char.img && char.img.startsWith('si_') && char.img.endsWith('_s')) {
                    spineId = char.img.slice(3, -2);
                }

                const mfgKey = MANUFACTURER_ALIASES[char.manufacturer] || 'UNKNOWN';
                const mfgInfo = MANUFACTURERS[mfgKey];
                const nameKey = (char.name || '').trim().toLowerCase();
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

                let specialTerminalMessage = override?.specialTerminalMessage || '';
                if (!specialTerminalMessage && override?.restricted) {
                    specialTerminalMessage = DEFAULT_RESTRICTED_MESSAGE;
                }

                return {
                    id: spineId,
                    name: char.name || spineId,
                    displayName: char.name || spineId,
                    manufacturerKey: mfgKey,
                    manufacturer: mfgInfo ? mfgInfo.label : (char.manufacturer || 'UNKNOWN'),
                    squad: char.squad || 'UNASSIGNED',
                    img: char.img,
                    url: char.url,
                    isElegg,
                    isAnis,
                    isAnisStar,
                    isRapunzel,
                    restricted: Boolean(override?.restricted || specialTerminalMessage),
                    specialTerminalMessage
                };
            })
            .filter(char => char.id !== '');

        return {
            characters,
            productionRules,
            characterProduction
        };
    }

    async fetchJson(url) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} fetching ${url}`);
        }
        return response.json();
    }
}

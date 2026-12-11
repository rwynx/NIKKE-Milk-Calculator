export const NKAS_DATA_URL = 'https://nkas.pages.dev/nk_data/nikkegg/characters.json';
export const NKAS_THUMB_BASE = 'https://nkas.pages.dev/characters';
export const NKAS_L2D_BASE = 'https://nkas-l2d.pages.dev/characters';
export const NKAS_SKINS_URL = 'https://nkas-l2d.pages.dev/characters.json';

export const EXTRA_NPCS = [
    { id: 'c561_00', name: 'Ziz', manufacturer: 'Pilgrim', squad: 'Four Beasts (NPC)' },
    { id: 'c560_00', name: 'Behemoth', manufacturer: 'Pilgrim', squad: 'Four Beasts (NPC)' },
    { id: 'c562_00', name: 'Leviathan', manufacturer: 'Pilgrim', squad: 'Four Beasts (NPC)' },
    { id: 'c563_00', name: 'Bahamut', manufacturer: 'Pilgrim', squad: 'Four Beasts (NPC)' },
    { id: 'c890_00', name: 'Papillon', manufacturer: 'Eden', squad: 'Eden (NPC)' },
    { id: 'c236_00', name: 'Papillon (Reborn)', manufacturer: 'Eden', squad: 'Eden (NPC)' },
    { id: 'c943_00', name: 'Liliweiss', manufacturer: 'Pilgrim', squad: 'Goddess (NPC)' },
    { id: 'c980_00', name: 'Hansel', manufacturer: 'Pilgrim', squad: 'Old Tales (NPC)' },
    { id: 'c981_00', name: 'Gretel', manufacturer: 'Pilgrim', squad: 'Old Tales (NPC)' },
    { id: 'c982_00', name: 'Red Shoes', manufacturer: 'Pilgrim', squad: 'Old Tales (NPC)' },
    { id: 'c263_00', name: 'Indivilia', manufacturer: 'Pilgrim', squad: 'Heretic (NPC)' },
    { id: 'c9017_00', name: 'Altruia', manufacturer: 'Pilgrim', squad: 'Heretic (NPC)' },
    { id: 'c9025_00', name: 'Egovista', manufacturer: 'Pilgrim', squad: 'Heretic (NPC)' },
    { id: 'c929_00', name: 'Cecil', manufacturer: 'Eden', squad: 'Eden (NPC)' },
    { id: 'c013_00', name: 'Marian', manufacturer: 'Elysion', squad: 'Silver Gun (NPC)' },
    { id: 'c9041_00', name: 'Doctor Maria', manufacturer: 'Central Gov', squad: 'Research Lab (NPC)' },
    { id: 'c9020_00', name: 'Pretty', manufacturer: 'Tetra', squad: 'Tetra Star (NPC)' },
    { id: 'c9003_00', name: 'Mrs. Miss', manufacturer: 'Tetra', squad: 'Entertainment (NPC)' },
    { id: 'c9024_00', name: 'Yoyo', manufacturer: 'Tetra', squad: 'Tetra Line (NPC)' },
    { id: 'c907_00', name: 'Shifty', manufacturer: 'Central Gov', squad: 'Central Gov (NPC)' },
    { id: 'c610_00', name: 'Mekami Shifty', manufacturer: 'Central Gov', squad: 'Central Gov (NPC)' },
    { id: 'c993_00', name: 'Mecha Shifty', manufacturer: 'Central Gov', squad: 'Central Gov (NPC)' },
    { id: 'c371_00', name: 'Endless', manufacturer: 'Central Gov', squad: 'Ark Guard (NPC)' },
    { id: 'c370_00', name: 'Eternity', manufacturer: 'Central Gov', squad: 'Ark Guard (NPC)' },
    { id: 'c904_00', name: 'Enikk', manufacturer: 'Central Gov', squad: 'Ark AI (NPC)' },
    { id: 'c928_00', name: 'Einkk', manufacturer: 'Central Gov', squad: 'Simulation AI (NPC)' },
    { id: 'c481_00', name: 'Fragile', manufacturer: 'Missilis', squad: 'Pathfinder (NPC)' },
    { id: 'c480_00', name: 'Liveryn', manufacturer: 'Missilis', squad: 'Pathfinder (NPC)' },
    { id: 'c973_00', name: 'Jien', manufacturer: 'Missilis', squad: 'M.M.R. (NPC)' }
];

export const DEFAULT_RESTRICTED_MESSAGE =
    'A.C.P.U. DIRECTIVE 403 // DIAGNOSTIC PROHIBITED FOR THIS SUBJECT. INCIDENT LOGGED. DRONE STRIKE IMMINENT.';

export const MEME_ASSETS = {
    mustang: './assets/memes/mustang_banging.jpg',
    anis: ['./assets/memes/Anis_RealSun.png', './assets/memes/Anis_Gallons.png'],
    elegg: ['./assets/memes/Elegg_RealSun.png', './assets/memes/Elegg_Gallons.png'],
    rapunzel: ['./assets/memes/Rapunzel_RealSun.png', './assets/memes/Rapunzel_Gallons.png'],
    milkoff: './assets/memes/insane_milkoff.png',
    levi: './assets/memes/tooflatbro.jpg'
};

export const MUSTANG_MEME_BOOST_IDS = new Set([
    'c012_00', // Anis
    'c015_00', // Anis: Sparkling Summer
    'c017_00', // Anis: Star
    'c270_00', // Blanc
    'c271_00', // Noir
    'c310_00', // Ade
    'c315_00', // Ade: Agent Bunny
    'c550_00', // Bay
    'c551_00', // Clay
    'c520_00', // Bready
    'c316_00', // Velvet
    'c312_00', // Soda
    'c314_00'  // Soda: Twinkling Bunny
]);

export const MANUFACTURERS = {
    ELYSION: {
        key: 'ELYSION',
        label: 'ELYSION',
        short: 'ELY',
        icon: './assets/manufacturers/Elysion.webp',
        color: '#e11d5a'
    },
    MISSILIS: {
        key: 'MISSILIS',
        label: 'MISSILIS INDUSTRY',
        short: 'MIS',
        icon: './assets/manufacturers/Missilis.webp',
        color: '#1d78f2'
    },
    TETRA: {
        key: 'TETRA',
        label: 'TETRA LINE',
        short: 'TET',
        icon: './assets/manufacturers/Tetra.webp',
        color: '#e8b923'
    },
    PILGRIM: {
        key: 'PILGRIM',
        label: 'PILGRIM',
        short: 'PIL',
        icon: './assets/manufacturers/Pilgrim.webp',
        color: '#18d4d4'
    },
    ABNORMAL: {
        key: 'ABNORMAL',
        label: 'ABNORMAL',
        short: 'ABN',
        icon: './assets/manufacturers/Abnormal.webp',
        color: '#f26b21'
    },
    CENTRAL_GOV: {
        key: 'CENTRAL_GOV',
        label: 'CENTRAL GOV',
        short: 'CGOV',
        icon: './assets/manufacturers/CentralGov.webp',
        color: '#94c5ff'
    },
    EDEN: {
        key: 'EDEN',
        label: 'EDEN',
        short: 'EDEN',
        icon: './assets/manufacturers/Eden.webp',
        color: '#94c5ff'
    }
};

export const MANUFACTURER_ALIASES = {
    Elysion: 'ELYSION',
    ELYSION: 'ELYSION',
    Missilis: 'MISSILIS',
    'MISSILIS INDUSTRY': 'MISSILIS',
    Tetra: 'TETRA',
    'TETRA LINE': 'TETRA',
    Pilgrim: 'PILGRIM',
    PILGRIM: 'PILGRIM',
    Abnormal: 'ABNORMAL',
    ABNORMAL: 'ABNORMAL',
    'Central Gov': 'CENTRAL_GOV',
    'CENTRAL GOV': 'CENTRAL_GOV',
    CENTRAL_GOV: 'CENTRAL_GOV',
    Eden: 'EDEN',
    EDEN: 'EDEN'
};

export const BACKGROUNDS = [
    'Arboretum.webp',
    'ArkCore_Off.webp',
    'ArkCore_On.webp',
    'ArkGate_Far_d.webp',
    'ArkGate_Far_n.webp',
    'ArkOfLand_zoom_d.webp',
    'ArkOfLand_zoom_n.webp',
    'ArkOfLand_zoom_sunset.webp',
    'Beach_n.webp',
    'Beach_s.webp',
    'BeachCave_d.webp',
    'BeachCave_n.webp',
    'BeachCave_sunset.webp',
    'BlackMoon.webp',
    'BubbleMaker.webp',
    'Church_Inside.webp',
    'CleanBeach.webp',
    'CoinRushDrinkingZone.png',
    'CommandCenter_Day.webp',
    'CommandCenter_Night.jpg',
    'CruisePool_Day.webp',
    'CruisePoolNight.jpg',
    'CrystalDesert_d.webp',
    'CrystalField_1.webp',
    'CrystalField_2.webp',
    'DeepWater.webp',
    'DragonCastle.webp',
    'EdenLandingStrip.png',
    'FlowerGarden.webp',
    'GoddessStatue_Day.jpg',
    'GoddessStatue_Night.jpg',
    'Hotel_Night.jpg',
    'JailCorridor.jpg',
    'KrakenRockIsland_Night.jpg',
    'KrakenRockIsland_Sunset.jpg',
    'Laboratory.jpg',
    'LaboratoryCorridor_Night.jpg',
    'LightHouse_d.webp',
    'LightHouse_n.webp',
    'LightHouse_s.webp',
    'LiliweissGarden.webp',
    'LogHouseIn_Night.jpg',
    'LogHouseIn_Sunset.jpg',
    'LostSector.jpg',
    'MassiveObject_Q.webp',
    'MekaTemple.webp',
    'MissilisOffice.jpg',
    'NoCloudLand.webp',
    'Ocean.jpg',
    'Office_Day.jpg',
    'PinkBeach.webp',
    'RehabRoom.jpg',
    'RoseTree.jpg',
    'SakuraTree-Red.webp',
    'SchoolRoof_Day.jpg',
    'SchoolRoof_Night.jpg',
    'SchoolRoof_Sunset.jpg',
    'SealRoom1.jpg',
    'SealRoom2.jpg',
    'SecretGarden.jpg',
    'ShipBridge.jpg',
    'SilentBeach_Day.jpg',
    'Sky_Sunset.jpg',
    'SkyElevator.jpg'
];

export const DIAGNOSTIC_POOLS = {
    init: [
        'CENTRAL GOVERNMENT NETWORK HANDSHAKE...',
        'ACCESSING ARK PERSONNEL ARCHIVE...'
    ],
    identify: [
        'VERIFYING NIKKE SERIAL SIGNATURE...',
        'PULLING NIMPH DIAGNOSTIC PROFILE...'
    ],
    measure: [
        'CALIBRATING OPTICAL DENSITY ARRAY...',
        'SAMPLING TISSUE CAPACITANCE...',
        'ESTIMATING STRUCTURAL VOLUME...'
    ],
    calc: [
        'RUNNING PRODUCTION REGRESSION...',
        'COMPUTING 24H YIELD CURVE...',
        'NORMALIZING SENSOR DRIFT...'
    ],
    ceoEvents: {
        MISSILIS: [
            {
                header: 'MISSILIS FIREWALL TRIGGERED // CONNECTION TERMINATED.',
                headerType: 'error',
                hud: { mode: 'alert', label: 'FIREWALL // SYUEN_OVERRIDE' },
                replies: [
                    { text: 'SYUEN: "FUCK OFFFF!!!"', style: 'ceo-syuen', delay: 0.28 }
                ]
            },
            {
                header: 'MISSILIS ARCHIVE ACCESS REVOKED // INCOMING OVERRIDE.',
                headerType: 'error',
                hud: { mode: 'alert', label: 'FIREWALL // SYUEN_OVERRIDE' },
                replies: [
                    { text: 'SYUEN: "WHY ARE YOU EVEN MEASURING THIS?!"', style: 'ceo-syuen', delay: 0.28 },
                    { text: 'MUSTANG: "EEEEEEEEENTERTAINMEEENT~"', style: 'ceo-mustang', delay: 0.72 }
                ]
            },
            {
                header: 'MISSILIS DATABASE LOCKED // CEO BLOOD PRESSURE CRITICAL.',
                headerType: 'error',
                hud: { mode: 'alert', label: 'FIREWALL // SYUEN_OVERRIDE' },
                replies: [
                    { text: 'SYUEN: "H-HOW DID YOU EVEN GET ACCESS?!"', style: 'ceo-syuen', delay: 0.28 },
                    { text: 'INGRID: "Calm down, Syuen. It is clearly a tactical assessment."', style: 'ceo-ingrid', delay: 0.75 },
                    { text: 'MUSTANG: "EEEEEEEEENTERTAINMEEENT~"', style: 'ceo-mustang', delay: 0.78 }
                ]
            },
            {
                header: 'MISSILIS SECURITY BREACH // MANUAL TERMINATION ATTEMPTED.',
                headerType: 'error',
                hud: { mode: 'alert', label: 'FIREWALL // SYUEN_OVERRIDE' },
                replies: [
                    { text: 'SYUEN: "YOU FU**! I AM COMING FOR YOU!"', style: 'ceo-syuen', delay: 0.28 }
                ]
            },
            {
                header: 'MISSILIS ARCHIVE BREACH // CENTRAL AI OVERRIDE DETECTED.',
                headerType: 'error',
                hud: { mode: 'alert', label: 'ARK CORE // ENIKK_AUTH' },
                replies: [
                    { text: 'SYUEN: "WAIT- HOW DO YOU EVEN HAVE ACCESS TO THIS?!"', style: 'ceo-syuen', delay: 0.28 },
                    { text: 'ENIKK: "I have provided access for this very important experiment."', style: 'ceo-enikk', delay: 0.72 },
                    { text: 'SYUEN: "...ugh- fine."', style: 'ceo-syuen', delay: 1.18 }
                ]
            },
            {
                header: 'MISSILIS FIREWALL OVERRIDDEN // PRIORITY LEVEL OMEGA.',
                headerType: 'error',
                hud: { mode: 'alert', label: 'ARK CORE // ENIKK_AUTH' },
                replies: [
                    { text: 'SYUEN: "SHUT THIS STUPID TERMINAL DOWN RIGHT NOW!!"', style: 'ceo-syuen', delay: 0.28 },
                    { text: 'ENIKK: "This is part of a new experiment. Please be quiet."', style: 'ceo-enikk', delay: 0.72 },
                    { text: 'SYUEN: "...Tch."', style: 'ceo-syuen', delay: 1.18 }
                ]
            },
            {
                header: 'CENTRAL GOVERNMENT OVERRIDE // DEPUTY CHIEF ON LINE.',
                headerType: 'error',
                hud: { mode: 'outlier', label: 'ARK HQ // ANDERSEN_LINE' },
                replies: [
                    { text: 'ANDERSEN: "Heh. Up to fun little experiments without me, you cheeky bastard?"', style: 'ceo-andersen', delay: 0.28 },
                    { text: 'SYUEN: "ANDERSEN?! WHY AREN\'T YOU STOPPING THIS?!"', style: 'ceo-syuen', delay: 0.76 },
                    { text: 'ANDERSEN: "Keep it up. Now excuse me, I\'ve got a meeting in five minutes."', style: 'ceo-andersen', delay: 1.26 }
                ]
            }
        ],
        TETRA: [
            {
                header: 'TETRA VIP CHANNEL OPENED // ENTERTAINMENT OVERRIDE.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'TETRA // MUSTANG_LIVE' },
                replies: [
                    {
                        text: 'MUSTANG: "Haha commander, you\'re banging my Nikkes."',
                        style: 'ceo-mustang',
                        delay: 0.25,
                        meme: 'mustang',
                        vineBoom: true
                    }
                ]
            },
            {
                header: 'TETRA VIP CHANNEL OPENED // ENTERTAINMENT OVERRIDE.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'TETRA // MUSTANG_LIVE' },
                replies: [
                    {
                        text: 'MUSTANG: "Haha commander, you\'re banging my Nikkes."',
                        style: 'ceo-mustang',
                        delay: 0.25,
                        meme: 'mustang',
                        vineBoom: true
                    },
                    { text: 'SYUEN: "WHAT THE FUCK IS WRONG WITH BOTH OF YOU?!"', style: 'ceo-syuen', delay: 0.85 }
                ]
            },
            {
                header: 'TETRA TELEMETRY BOOSTED // MAXIMUM ENTERTAINMENT MODE.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'TETRA // ENTERTAINMENT' },
                replies: [
                    { text: 'MUSTANG: "ENTERTAINMENTOOOO!! Double the sensor sensitivity, Commander!"', style: 'ceo-mustang', delay: 0.28 },
                    { text: 'INGRID: "Mustang, this terminal is supposed to be tactical."', style: 'ceo-ingrid', delay: 0.75 }
                ]
            },
            {
                header: 'TETRA ARCHIVE UNLOCKED // VIP CLEARANCE GRANTED.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'TETRA // MUSTANG_APPROVED' },
                replies: [
                    { text: 'MUSTANG: "Magnifique! Measuring Tetra\'s finest assets? Très bien!"', style: 'ceo-mustang', delay: 0.28 },
                    { text: 'SYUEN: "Why are you encouraging this degenerate?!"', style: 'ceo-syuen', delay: 0.75 }
                ]
            },
            {
                header: 'ARK EXECUTIVE CHANNEL // MULTI-PARTY INTERCEPT.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'ARK HQ // ANDERSEN_LIVE' },
                replies: [
                    { text: 'MUSTANG: "Deputy Chief! Care to witness peak ENTERTAINMENT?!"', style: 'ceo-mustang', delay: 0.28 },
                    { text: 'ANDERSEN: "Just stepped out of the shower, so make it quick. ...heh, not bad."', style: 'ceo-andersen', delay: 0.8 },
                    { text: 'SYUEN: "PUT A DAMN SHIRT ON AND DO YOUR JOB!!"', style: 'ceo-syuen', delay: 1.28 }
                ]
            }
        ],
        ELYSION: [
            {
                header: 'ELYSION TACTICAL FEED INTERCEPTED // CEO MONITORING.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ELYSION // TACTICAL_EVAL' },
                replies: [
                    { text: 'INGRID: "Heh, pretty tactical, isn\'t it?"', style: 'ceo-ingrid', delay: 0.28 },
                    { text: 'SYUEN: "What the FUCK are you EVEN talking about?!"', style: 'ceo-syuen', delay: 0.75 }
                ]
            },
            {
                header: 'ELYSION COMMAND OVERRIDE // CLASSIFIED LOGISTICS.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ELYSION // TACTICAL_LOG' },
                replies: [
                    { text: 'INGRID: "Approved. File this under Tactical Hydration Logistics."', style: 'ceo-ingrid', delay: 0.28 },
                    { text: 'SYUEN: "YOU CAN\'T JUST PUT \'TACTICAL\' IN FRONT OF EVERYTHING!"', style: 'ceo-syuen', delay: 0.75 }
                ]
            },
            {
                header: 'ELYSION MEDICAL ARCHIVE // TACTICAL CLEARANCE VERIFIED.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ELYSION // INGRID_COMMS' },
                replies: [
                    { text: 'INGRID: "Extremely tactical metrics, Commander. Carry on."', style: 'ceo-ingrid', delay: 0.28 },
                    { text: 'MUSTANG: "Ooh la la~ Even Ingrid appreciates fine entertainment!"', style: 'ceo-mustang', delay: 0.75 }
                ]
            },
            {
                header: 'ELYSION SENSOR SYNC // TACTICAL CALIBRATION COMPLETE.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ELYSION // TACTICAL_SYNC' },
                replies: [
                    { text: 'INGRID: "Elysion prides itself on tactical yield. Do not ask questions."', style: 'ceo-ingrid', delay: 0.28 },
                    { text: 'ENIKK: "Impressive results. Archiving data."', style: 'ceo-enikk', delay: 0.78 }
                ]
            },
            {
                header: 'DEPUTY CHIEF CLEARANCE // PRIORITY OBSERVATION.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ARK HQ // ANDERSEN_AUTH' },
                replies: [
                    { text: 'INGRID: "Deputy Chief, I assure you this is strictly a tactical evaluation."', style: 'ceo-ingrid', delay: 0.28 },
                    { text: 'ANDERSEN: "Relax, Ingrid. Send the final figures to my desk—right after my meeting in five."', style: 'ceo-andersen', delay: 0.82 }
                ]
            }
        ],
        PILGRIM: [
            {
                header: 'ANOMALOUS QUERY // SURFACE ARCHIVE ACCESSED.',
                headerType: 'warning',
                hud: { mode: 'alert', label: 'SURFACE // STRAY_INTERCEPT' },
                replies: [
                    { text: 'SYUEN: "Ugh—are you doing this AGAIN?! That\'s not even an Ark Nikke!"', style: 'ceo-syuen', delay: 0.28 },
                    { text: 'ENIKK: "I have provided access. Please remain quiet, Syuen."', style: 'ceo-enikk', delay: 0.78 },
                    { text: 'SYUEN: "...ugh."', style: 'ceo-syuen', delay: 1.24 },
                    { text: 'MUSTANG: "Commandeerr! You still banging Nikkes? MAGNIFIQUE!~"', style: 'ceo-mustang', delay: 1.55 }
                ]
            },
            {
                header: 'UNREGISTERED SIGNATURE // CENTRAL AI MONITORING.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ARK CORE // ENIKK_LOG' },
                replies: [
                    { text: 'ENIKK: "Surface entity logged. Impressive results."', style: 'ceo-enikk', delay: 0.28 }
                ]
            },
            {
                header: 'SURFACE RECON CHANNEL // UNAUTHORIZED SIGNAL TRACE.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'SURFACE // ENIGMA_PING' },
                replies: [
                    { text: 'SYUEN: "Wait, why the hell is a Pilgrim in this terminal?!"', style: 'ceo-syuen', delay: 0.28 },
                    { text: 'INGRID: "Classified surface intel. Very tactical."', style: 'ceo-ingrid', delay: 0.72 },
                    { text: 'SYUEN: "AM I THE ONLY SANE PERSON HERE?!"', style: 'ceo-syuen', delay: 1.08 },
                    { text: 'MUSTANG: "HAHA~ he\'s banging my Nikkes- wait, not even mine! BRAVOOO!"', style: 'ceo-mustang', delay: 1.42 }
                ]
            },
            {
                header: 'SURFACE RECON OVERRIDE // DEPUTY CHIEF ON LINE.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ARK HQ // ANDERSEN_LINE' },
                replies: [
                    { text: 'ANDERSEN: "Running surface diagnostics on a Pilgrim? Bold move, Commander."', style: 'ceo-andersen', delay: 0.28 },
                    { text: 'ANDERSEN: "Send me the report later. I\'ve got a meeting in five minutes."', style: 'ceo-andersen', delay: 0.84 }
                ]
            },
            {
                header: 'ARK COMMAND FEED // DEPUTY CHIEF INTERCEPT.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'ARK HQ // ANDERSEN_AUTH' },
                replies: [
                    { text: 'SYUEN: "ANDERSEN! HE\'S PULLING UNREGISTERED PILGRIM DATA AGAIN!"', style: 'ceo-syuen', delay: 0.28 },
                    { text: 'ANDERSEN: "Relax, Syuen. Consider it... field research. Gotta run—meeting in five."', style: 'ceo-andersen', delay: 0.82 }
                ]
            },
            {
                header: 'DEPUTY CHIEF CHANNEL // DIRECT TRANSMISSION.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ARK HQ // ANDERSEN_LIVE' },
                replies: [
                    { text: 'ANDERSEN: "Heh-you cheeky bastard. Show me the results later."', style: 'ceo-andersen', delay: 0.28 },
                    { text: 'ANDERSEN: "Gotta go now, I\'ve got a meeting in five minutes."', style: 'ceo-andersen', delay: 0.84 }
                ]
            },
            {
                header: 'CENTRAL GOVERNMENT CLEARANCE // PRIORITY MISSION.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ARK HQ // FULL_CLEARANCE' },
                replies: [
                    { text: 'ANDERSEN: "Now that\'s a good Commander, heh. Enikk, give him full clearance for this \'mission\'."', style: 'ceo-andersen', delay: 0.28 },
                    { text: 'ENIKK: "Full clearance granted. Observing."', style: 'ceo-enikk', delay: 0.86 }
                ]
            },
            {
                goddessOnly: true,
                excludeLiliweiss: true,
                header: 'ENCRYPTED SURFACE LOG // DEPUTY CHIEF ACCESS.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ARK HQ // ANDERSEN_LOG' },
                replies: [
                    { text: 'ANDERSEN: "Heh... some things really don\'t change, even after a hundred years."', style: 'ceo-andersen', delay: 0.28 },
                    { text: 'LILIWEISS: "Right? That\'s my girl~ heh."', style: 'ceo-liliweiss', delay: 0.8 },
                    { text: 'ANDERSEN: "...Forget both of us said that. Meeting in five."', style: 'ceo-andersen', delay: 1.32 }
                ]
            },
            {
                goddessOnly: true,
                header: 'UNTRACEABLE GODDESS FREQUENCY // DUAL SIGNAL.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'GODDESS // SIGNAL_ECHO' },
                replies: [
                    { text: 'ANDERSEN: "Not bad at all. Anyway, I\'ve got a meeting in five minutes."', style: 'ceo-andersen', delay: 0.28 },
                    { text: 'LILIWEISS: "Ugh, there he goes again..."', style: 'ceo-liliweiss', delay: 0.84 }
                ]
            },
            {
                goddessOnly: true,
                header: 'ANCIENT SURFACE RELAY // UNKNOWN SIGNAL INTERCEPTED.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'GODDESS // LILIWEISS_PING' },
                replies: [
                    { text: 'ANDERSEN: "Keep up the good research, Commander. Just like old times."', style: 'ceo-andersen', delay: 0.28 },
                    { text: 'LILIWEISS: "My, my... you really did pass down all your worst habits, didn\'t you?"', style: 'ceo-liliweiss', delay: 0.84 }
                ]
            }
        ],
        OTHER: [
            {
                header: 'OPEN ARK CHANNEL // UNAUTHORIZED CEO EAVESDROPPING.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'ARK // CEO_INTERCEPT' },
                replies: [
                    { text: 'INGRID: "Woah, how do we even have biometrics for this unit? Very tactical."', style: 'ceo-ingrid', delay: 0.28 },
                    { text: 'SYUEN: "STOP ENCOURAGING HIM!!"', style: 'ceo-syuen', delay: 0.75 },
                ]
            },
            {
                header: 'CENTRAL AI OBSERVATION // CLEARANCE LEVEL OMEGA.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ARK CORE // ENIKK_LOG' },
                replies: [
                    { text: 'ENIKK: "Hmm. Impressive results."', style: 'ceo-enikk', delay: 0.28 }
                ]
            },
            {
                header: 'CENTRAL GOVERNMENT DIRECTIVE // DEPUTY CHIEF SIGN-OFF.',
                headerType: 'normal',
                hud: { mode: 'outlier', label: 'ARK HQ // ANDERSEN_AUTH' },
                replies: [
                    { text: 'ANDERSEN: "Unauthorized biometric research on an unknown entity? Sounds like a good time."', style: 'ceo-andersen', delay: 0.28 },
                    { text: 'ANDERSEN: "Don\'t let Syuen catch you. Gotta run—meeting in five."', style: 'ceo-andersen', delay: 0.84 }
                ]
            },
            {
                header: 'OPEN ARK CHANNEL // SIGNAL HIJACK DETECTED.',
                headerType: 'warning',
                hud: { mode: 'outlier', label: 'ARK // MUSTANG_FEED' },
                replies: [
                    {
                        text: 'MUSTANG: "Haha commander, you\'re banging my Nikkes... wait, not even mine! BRAVO!"',
                        style: 'ceo-mustang',
                        delay: 0.28,
                        meme: 'mustang',
                        vineBoom: true
                    }
                ]
            }
        ]
    },
    liliweissCameos: [
        'LILIWEISS: "Ugh, there he goes again..."',
        'LILIWEISS: "Right? That\'s my girl~ heh."',
        'LILIWEISS: "Meeting in five? Honestly, some things never change~"',
        'LILIWEISS: "Heh... you two really are hopeless."'
    ],
    eleggCompare: [
        'CROSS-REFERENCING ELEGG BASELINE...',
        'ELEGG BENCHMARK RETRIEVED // VARIANCE UNMATCHED.',
        'WARNING: SUBJECT APPROACHING ELEGG PARAMETERS.',
        'COMPARISON COMPLETE // ELEGG REMAINS A STATISTICAL OUTLIER.',
        'ELEGG REFERENCE SET REQUIRES EXTRA CACHE ALLOCATION.'
    ],
    eleggSelf: [
        'PRIMARY REFERENCE DETECTED // SUBJECT IS THE ELEGG BASELINE.',
        'ELEGG REMAINS A STATISTICAL OUTLIER.',
        'RECALIBRATING UPPER SENSOR CEILING FOR BENCHMARK SUBJECT...',
        'ELEGG REFERENCE SET REQUIRES EXTRA CACHE ALLOCATION.',
        'BASELINE INTEGRITY VERIFIED // ELEGG IS STILL UNMATCHED.',
        'RIVALRY ALERT IGNORED // ADMIN BIAS LOCKS ELEGG AT #1.'
    ],
    anisCompare: [
        'CROSS-REFERENCING ELEGG // ANIS DUAL BENCHMARK...',
        'SUBJECT OUTPUT WELL BELOW ANIS-CLASS CONTAINMENT THRESHOLD.',
        'BENCHMARK NOTE: ANIS AND ELEGG STILL IN DEADLOCK.'
    ],
    anisSelf: [
        'ANIS SIGNATURE LOCKED // SODA-TO-YIELD CONVERSION AT 148%.',
        'WARNING: FRONT & REAR COUNTERWEIGHTS BENDING OPTICAL ARRAY.',
        'ARCH-NEMESIS ALERT // ACTIVELY CONTESTING THE ELEGG THRONE.',
        'TETRA ENGINEERING AUDIT: GRAVITY HAS OFFICIALLY LOST THIS FIGHT.',
        'CENTRAL GOVERNMENT NOTE: DO NOT FORWARD THIS REPORT TO ELEGG.'
    ],
    anisStarSelf: [
        'STAR-CLASS ANOMALY // BOTH FRONT & REAR ASSETS EXCEEDING SPECS.',
        'THRONE STATUS: CRITICAL // ELEGG BENCHMARK UNDER DIRECT SIEGE.',
        'OPTICAL ARRAY OVERLOADED BY MASSIVE BILATERAL PAYLOAD.',
        'ELEGG RECORD BREACHED // SYSTEM ADMIN FILING OFFICIAL PROTEST.',
        'MUSTANG OVERRIDE: "ENTERTAINMENTOOOO!! THE SENSORS ARE MELTING!!"',
        'CONTAINMENT ALERT // COUNTERS BUDGET REDIRECTED TO EXTRA TANKS.'
    ],
    rapunzelSelf: [
        'AN UNREGISTERED CHALLENGER // NEW CONTENDER ENTERS THE CHARTS!',
        'SURFACE ANOMALY // GODDESS-ERA YIELD CHALLENGING ELEGG & ANIS.',
        'WARNING: SUBJECT THOUGHT PATTERNS EXCEEDING ARK MORALITY FILTERS.',
        'HOLY MOTHER OF OUTPUT // CONTAINMENT BLESSING REQUIRED IMMEDIATELY.',
        'HOLY SHIT! THE OUTPUT // I\'M BUSSING ALL OVER MY SCREEN-',
        'PIONEER TELEMETRY SHOCK // ARK ANALYSTS DID NOT SEE THIS ONE COMING.',
        'DIVINE PAYLOAD DETECTED // ELEVATING SUBJECT TO TOP-TIER CONTENDER.'
    ],
    milkoffAlerts: {
        rapunzel: 'CRITICAL ANOMALY // OUTPUT ALMOST IDENTICAL TO ANIS & ELEGG?! A NEW CONTENDER ENTERS THE RING!!',
        anis: 'CRITICAL ANOMALY // ANIS, ELEGG & RAPUNZEL LOCKED IN A THREE-WAY 15L+ DEADLOCK!!',
        elegg: 'CRITICAL ANOMALY // ELEGG THRONE CHALLENGED BY BOTH ANIS & RAPUNZEL AT ONCE!!'
    },
    milkoffAdmin: [
        'ADMIN: "EHM- ELEGG, ANIS, RAPUNZEL, COME TO THE COMMAND CENTER."',
        'ADMIN: "COMMAND CENTER, 10 MINUTES. BRING EXTRA CONTAINERS."'
    ],
    leviSelf: [
        'MEMORY LOG FROM BEAUTY: "FLAT. HARD. ME DON\'T LIKE."',
        'ADMIN: "YOU FLAT-CHESTED BRAT, UGH!" // SUBJECT VISIBLY FUMING.',
        '// SURFACE TOPOLOGY READS COMPLETELY FLAT.',
        'RECALIBRATING SENSORS FOR THE SUBJECT: LEVIATHAN... STILL NOTHING. MOVING ON.'
    ],
    humorous: [
        'SENSOR RECALIBRATION RECOMMENDED.',
        'DATA INTEGRITY: QUESTIONABLE.',
        'SCIENTIFIC RIGOR: TECHNICALLY NOMINAL.',
        'PLEASE DO NOT QUESTION THE METHODOLOGY.',
        'BIOLOGICAL PARAMETERS: MILDLY CONCERNING.',
        '...WHY IS THIS EVEN IN THE ARK DATABASE?',
        'WHO WROTE THIS SHIT?!',
        'ADMIN COMMENT: "I\'LL HAVE TO SEE THE SUBJECT IN PERSON TO VERIFY THIS..."',
        'PEER REVIEW: "ACKSHUALLY, SIZE DOESN\'T EQUAL OUTPUT—" [CONNECTION TERMINATED BY ADMIN]',
        'NOTE TO BIOLOGY MAJORS: PLEASE DO NOT QUESTION THE METHODOLOGY.'
    ],
    characterEvents: {
        c610_00: {
            chance: 0.85,
            exclusive: true,
            events: [
                {
                    header: 'ARK OPERATOR CHANNEL // INCOMING PRIORITY PING.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'OPS // SHIFTY_INTERCEPT' },
                    replies: [
                        { text: 'SHIFTY: "W-Wait—who uploaded THAT version of me into the scanner?!"', style: 'ceo-shifty', delay: 0.28 },
                        { text: 'SHIFTY: "You— brat!! C-Commander, sorry about this!!"', style: 'ceo-shifty', delay: 0.88 }
                    ]
                },
                {
                    header: 'OPERATOR COMMS // UNAUTHORIZED PROFILE DETECTED.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'OPS // SHIFTY_ALERT' },
                    replies: [
                        { text: 'SHIFTY: "Hold on... why is THAT one pulling Ark Reserve numbers?!"', style: 'ceo-shifty', delay: 0.28 },
                        { text: 'SHIFTY: "You-! Delete that now!"', style: 'ceo-shifty', delay: 0.88 }
                    ]
                },
                {
                    header: 'CENTRAL GOV FEED // OPERATOR OVERRIDE.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'OPS // SHIFTY_LIVE' },
                    replies: [
                        { text: 'SHIFTY: "You— brat!! When did she even add these!?"', style: 'ceo-shifty', delay: 0.28 },
                        { text: 'ANDERSEN: "Heh. Calm down, Shifty. She\'s fiiine. Anyway, gotta run-meeting in five."', style: 'ceo-andersen', delay: 0.92 }
                    ]
                }
            ]
        },
        c993_00: {
            chance: 0.5,
            exclusive: true,
            events: [
                {
                    header: 'BIOMETRIC OVERRIDE // NON-ORGANIC CHASSIS DETECTED.',
                    headerType: 'warning',
                    hud: { mode: 'alert', label: 'ALERT // MECHA_YIELD' },
                    replies: [
                        { text: 'SHIFTY: "Wait... what?! HOW?!"', style: 'ceo-shifty', delay: 0.28 },
                        { text: 'ENIKK: "Very... interesting."', style: 'ceo-enikk', delay: 0.86 }
                    ]
                },
                {
                    header: 'HARDWARE TELEMETRY // HYDRAULIC MANIFOLD OVERFLOW.',
                    headerType: 'warning',
                    hud: { mode: 'alert', label: 'ALERT // MECHA_SHIFTY' },
                    replies: [
                        { text: 'SHIFTY: "Wait... what?! OH! SHE\'S LEAKING!"', style: 'ceo-shifty', delay: 0.28 },
                        { text: 'ENIKK: "Very... interesting. This model can produce oil...? Logging anomaly for further research."', style: 'ceo-enikk', delay: 0.88 }
                    ]
                }
            ]
        },
        c9003_00: {
            chance: 0.9,
            exclusive: false,
            events: [
                {
                    header: 'TETRA VIP CHANNEL // CEO INTERCEPT (HEART RATE ELEVATED).',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'TETRA // MUSTANG_DOWNBAD' },
                    replies: [
                        { text: 'MUSTANG: "OH MON DIEU... MRS. MISS?! STILL STACKED LIKE A GOLD RECORD, BABY!!"', style: 'ceo-mustang', delay: 0.28 },
                        { text: 'ANDERSEN: "Oh wow. Lucky bastard, hehe. Don\'t forget we have a meeting in five, Mustang."', style: 'ceo-andersen', delay: 0.92 }
                    ]
                },
                {
                    header: 'TETRA LINE ARCHIVE // CLASSIFIED BACKSTAGE LOG.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'TETRA // OLD_FLAME' },
                    replies: [
                        { text: 'MUSTANG: "COMMANDER!! HANDS OFF THE KEYBOARD—SHE WAS MY GREATEST HIT BEFORE YOU WERE BORN!!"', style: 'ceo-mustang', delay: 0.28 },
                        { text: 'MUSTANG: "AHHH... THOSE BACKSTAGE NIGHTS... PURE, UNFILTERED ENTERTAINMENT!!~"', style: 'ceo-mustang', delay: 0.86, meme: 'mustang', vineBoom: true },
                        { text: 'ANDERSEN: "Oh wow. Lucky bastard, hehe. Enikk, mute his mic."', style: 'ceo-andersen', delay: 1.46 }
                    ]
                },
                {
                    header: 'ENTERTAINMENT DIRECTIVE // NOSTALGIA OVERLOAD.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'TETRA // VIP_PRODUCER' },
                    replies: [
                        { text: 'MUSTANG: "MAMA MIA—THE NUMBERS STILL HIT PLATINUM!! I\'D SIGN MY SOUL OVER AGAIN IN A HEARTBEAT!!"', style: 'ceo-mustang', delay: 0.28 },
                        { text: 'ANDERSEN: "Heh. Look at him sweating. Lucky bastard... alright, show me those results later."', style: 'ceo-andersen', delay: 0.92 }
                    ]
                },
                {
                    header: 'TETRA PRIVATE LINE // UNFILTERED TRANSMISSION.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'TETRA // MUSTANG_LIVE' },
                    replies: [
                        { text: 'MUSTANG: "COMMANDER, YOU HAVE NO IDEA WHAT YOU\'RE MEASURING—THAT WOMAN RUINED MY SLEEP SCHEDULE FOR A DECADE!!"', style: 'ceo-mustang', delay: 0.28 },
                        { text: 'ANDERSEN: "Oh wow. Lucky bastard, hehe."', style: 'ceo-andersen', delay: 0.9 }
                    ]
                }
            ]
        },
        c371_00: {
            chance: 0.88,
            exclusive: true,
            events: [
                {
                    header: 'ARK CORE TELEMETRY // ENIKK CONSTRUCT MONITOR.',
                    headerType: 'normal',
                    hud: { mode: 'outlier', label: 'ARK AI // ENIKK_DESIGN' },
                    replies: [
                        { text: 'ENIKK: "Oh? I did not explicitly engineer this output... yet I am surprisingly pleased."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'ANDERSEN: "Heh. Nice specs, Enikk. Send me the blueprints later—got a meeting in five."', style: 'ceo-andersen', delay: 0.92 }
                    ]
                },
                {
                    header: 'CENTRAL AI CHANNEL // CREATOR AUDIT.',
                    headerType: 'normal',
                    hud: { mode: 'outlier', label: 'ARK AI // ENDLESS_LOG' },
                    replies: [
                        { text: 'ENIKK: "Unexpectedly generous readings. Truly, my craftsmanship knows no equal."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'MUSTANG: "ENIKK!! YOU BUILT HER IN SECRET WITH SPECS LIKE THAT?! MAGNIFIQUE, BABY!!"', style: 'ceo-mustang', delay: 0.9 }
                    ]
                },
                {
                    header: 'ARK DEFENSE ARCHIVE // BIOMETRIC ANOMALY.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'ARK AI // PROUD_CREATOR' },
                    replies: [
                        { text: 'ENIKK: "Hm. Higher yield than projected... a delightful bonus for Ark morale."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'MUSTANG: "WHO NEEDS TETRA R&D WHEN THE ARK AI IS COOKING LIKE THIS?! PURE ENTERTAINMENT!!"', style: 'ceo-mustang', delay: 0.88 },
                        { text: 'ANDERSEN: "Easy, Mustang. Though I can\'t say I disagree. Gotta run—meeting in five."', style: 'ceo-andersen', delay: 1.48 }
                    ]
                }
            ]
        },
        c370_00: {
            chance: 0.88,
            exclusive: true,
            events: [
                {
                    header: 'ARK CORE TELEMETRY // ENIKK CONSTRUCT MONITOR.',
                    headerType: 'normal',
                    hud: { mode: 'outlier', label: 'ARK AI // ENIKK_DESIGN' },
                    replies: [
                        { text: 'ENIKK: "Remarkable... I designed Eternity for defense, yet these numbers are rather gratifying."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'ANDERSEN: "Heh. You really didn\'t hold back on the chassis, Enikk. Respect."', style: 'ceo-andersen', delay: 0.92 }
                    ]
                },
                {
                    header: 'CENTRAL AI CHANNEL // CREATOR AUDIT.',
                    headerType: 'normal',
                    hud: { mode: 'outlier', label: 'ARK AI // ETERNITY_LOG' },
                    replies: [
                        { text: 'ENIKK: "Oh... exceeding my own estimates already. I suppose perfection comes naturally to me."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'MUSTANG: "OH MON DIEU—ENIKK, SIGN HER TO TETRA IMMEDIATELY!! THIS IS ART, BABY!!"', style: 'ceo-mustang', delay: 0.9 }
                    ]
                },
                {
                    header: 'ARK DEFENSE ARCHIVE // BIOMETRIC ANOMALY.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'ARK AI // PROUD_CREATOR' },
                    replies: [
                        { text: 'ENIKK: "Curious... I did not recall allocating that much volume. Still, I approve."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'ANDERSEN: "Heh-cheeky design choice, Enikk. Forward me the full report after my meeting."', style: 'ceo-andersen', delay: 0.92 }
                    ]
                }
            ]
        },
        c904_00: {
            chance: 0.9,
            exclusive: true,
            events: [
                {
                    header: 'ARK CORE SELF-DIAGNOSTIC // DIRECT AI FEED.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'ARK AI // ENIKK_SELF' },
                    replies: [
                        { text: 'ENIKK: "Hmm... Interesting. I didn\'t even know I was capable of such a thing."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'ANDERSEN: "Heh. Even the Ark\'s judge isn\'t safe from the Commander. Nice numbers, Enikk."', style: 'ceo-andersen', delay: 0.92 }
                    ]
                },
                {
                    header: 'JUDICIAL MAINFRAME // UNEXPECTED SENSOR RETURN.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'ARK AI // ENIKK_SCAN' },
                    replies: [
                        { text: 'ENIKK: "Wait... my interface is purely judicial. How am I registering this output? Fascinating."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'ADMIN: "IF THE ARK AI HAS A BODY, WE ARE SCANNING IT. PLEASE DO NOT QUESTION THE METHODOLOGY."', style: 'ceo-admin', delay: 0.92 }
                    ]
                },
                {
                    header: 'CENTRAL ARBITRATION // BIOMETRIC OVERRIDE.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'ARK AI // JUDGE_YIELD' },
                    replies: [
                        { text: 'ENIKK: "Hmm... I didn\'t know I had that function installed. How very... interesting."', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'ADMIN: "JUDGEMENT DAY CAN WAIT. WE\'RE KEEPING THIS READING ON RECORD."', style: 'ceo-admin', delay: 0.88 },
                        { text: 'ANDERSEN: "Bold move scanning your own judge, Commander. Show me later—meeting in five."', style: 'ceo-andersen', delay: 1.48 }
                    ]
                }
            ]
        },
        c928_00: {
            chance: 0.58,
            exclusive: true,
            events: [
                {
                    header: 'ARK CORE RELAY // PASSIVE AI PING.',
                    headerType: 'normal',
                    hud: { mode: 'outlier', label: 'ARK AI // SISTER_PING' },
                    replies: [
                        { text: 'ENIKK: "...Good, I guess."', style: 'ceo-enikk', delay: 0.34 }
                    ]
                },
                {
                    header: 'SIMULATION ROOM TELEMETRY // BRIEF AUDIT.',
                    headerType: 'normal',
                    hud: { mode: 'outlier', label: 'ARK AI // ENIKK_NOTE' },
                    replies: [
                        { text: 'ENIKK: "Adequate. Moving on."', style: 'ceo-enikk', delay: 0.34 }
                    ]
                },
                {
                    header: 'ARK AI CROSS-LINK // MINIMAL RESPONSE.',
                    headerType: 'normal',
                    hud: { mode: 'outlier', label: 'ARK AI // ENIKK_BRIEF' },
                    replies: [
                        { text: 'ENIKK: "Fine, I suppose. Do not inform her that I looked."', style: 'ceo-enikk', delay: 0.34 }
                    ]
                },
                {
                    header: 'CENTRAL AI MONITOR // LOW-PRIORITY LOG.',
                    headerType: 'normal',
                    hud: { mode: 'outlier', label: 'ARK AI // ENIKK_CHECK' },
                    replies: [
                        { text: 'ENIKK: "Hm. Whatever works for the Simulation Room, I guess."', style: 'ceo-enikk', delay: 0.34 }
                    ]
                }
            ]
        },
        c9041_00: {
            chance: 0.9,
            exclusive: true,
            events: [
                {
                    header: 'GENETIC ARCHIVE // CLONE TELEMETRY CROSS-MATCH.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'LAB // MARIAN_LINK' },
                    replies: [
                        { text: 'MARIAN: "Oh... so if you can produce that much, Doctor... does that mean I can do it too? Commander, wanna test~?"', style: 'ceo-marian', delay: 0.28 },
                        { text: 'NO. 7: "I\'D DIE FOR THEM MILKERS..."', style: 'ceo-no7', delay: 0.94 }
                    ]
                },
                {
                    header: 'CLASSIFIED RESEARCH LOG // LEGACY SIGNAL.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'LAB // NO7_INTERCEPT' },
                    replies: [
                        { text: 'NO. 7: "LISTEN TO ME- I\'D DIE FOR THEM MILKERS. WE SHOULD PUT THAT IN THE OFFICIAL REPORT."', style: 'ceo-no7', delay: 0.28 },
                        { text: 'MARIAN: "Wait... if I\'m from you, Doctor Maria, then mine should be just as impressive! Right, Commander?!"', style: 'ceo-marian', delay: 0.94 }
                    ]
                },
                {
                    header: 'M.M.R. ARCHIVE // UNEXPECTED VOICE FEED.',
                    headerType: 'warning',
                    hud: { mode: 'outlier', label: 'LAB // MARIA_ORIGINS' },
                    replies: [
                        { text: 'MARIAN: "Whoa... Doctor Maria really is amazing! If you can do that, I can definitely do it too, Commander!"', style: 'ceo-marian', delay: 0.28 },
                        { text: 'NO. 7: "God bless science. Let\'s test that out, Marian."', style: 'ceo-no7', delay: 0.92 }
                    ]
                }
            ]
        },
        c812_00: {
            chance: 0.85,
            exclusive: true,
            events: [
                {
                    header: 'NON-ORGANIC SIGNATURE // MACHINE LIFEFORM DETECTED.',
                    headerType: 'warning',
                    hud: { mode: 'alert', label: 'ALERT // MOTOR_OIL' },
                    replies: [
                        { text: 'ENIKK: "Commander... that fluid is 10W-40 synthetic lubricant. Why are we measuring it?"', style: 'ceo-enikk', delay: 0.28 },
                        { text: 'ADMIN: "A YIELD IS A YIELD. LOGGING AS \'OIL\' AND MOVING ON."', style: 'ceo-admin', delay: 0.92 }
                    ]
                },
                {
                    header: 'BIOMETRIC ERROR // NO ORGANIC HARDWARE FOUND.',
                    headerType: 'warning',
                    hud: { mode: 'alert', label: 'ALERT // MACHINE_OIL' },
                    replies: [
                        { text: 'SHIFTY: "Uhh, Commander... the collection tank just filled up with black motor oil. Are you sure about this?!"', style: 'ceo-shifty', delay: 0.28 },
                        { text: 'ANDERSEN: "Heh. Even machine lifeforms aren\'t safe from you. Gotta run—meeting in five."', style: 'ceo-andersen', delay: 0.92 }
                    ]
                }
            ]
        },
        c973_00: {
            chance: 0.92,
            exclusive: true,
            events: [
                {
                    header: 'MISSILIS FIREWALL BREACH // CEO MELTDOWN IN PROGRESS.',
                    headerType: 'error',
                    hud: { mode: 'alert', label: 'ALERT // SYUEN_SEETHING' },
                    replies: [
                        { text: 'SYUEN: "WHY THE HELL ARE YOU SCANNING HER?! SHUT IT DOWN RIGHT NOW!!"', style: 'ceo-syuen', delay: 0.28 },
                        { text: 'SYUEN: "THOSE NUMBERS ARE FAKE!! SHE DEFINITELY RIGGED THE SENSORS JUST TO PISS ME OFF!!"', style: 'ceo-syuen', delay: 0.9 }
                    ]
                },
                {
                    header: 'M.M.R. EXECUTIVE CHANNEL // HOSTILE INTERCEPT.',
                    headerType: 'error',
                    hud: { mode: 'alert', label: 'MISSILIS // SISTER_BEEF' },
                    replies: [
                        { text: 'SYUEN: "UGH—DON\'T EVEN LOOK AT THAT SMUG WITCH!!"', style: 'ceo-syuen', delay: 0.28 },
                        { text: 'SYUEN: "AND STOP STARING AT THOSE NUMBERS!! BIGGER DOESN\'T MEAN BETTER, YOU IDIOT!!"', style: 'ceo-syuen', delay: 0.9 }
                    ]
                },
                {
                    header: 'MISSILIS NETWORK // EMERGENCY PURGE ATTEMPT FAILED.',
                    headerType: 'error',
                    hud: { mode: 'alert', label: 'ALERT // JEALOUSY_SPIKE' },
                    replies: [
                        { text: 'SYUEN: "...DELETE THAT LOG RIGHT NOW OR I\'M CUTTING YOUR BUDGET FOR LIFE!!"', style: 'ceo-syuen', delay: 0.44 }
                    ]
                },
                {
                    header: 'MISSILIS EXECUTIVE FEED // VITALS CRITICAL.',
                    headerType: 'error',
                    hud: { mode: 'alert', label: 'MISSILIS // SYUEN_COPE' },
                    replies: [
                        { text: 'SYUEN: "HER?! REALLY?! YOU\'D ACTUALLY PICK THAT CREEPY BITCH OVER ME?!"', style: 'ceo-syuen', delay: 0.28 },
                        { text: 'ADMIN: "SENSORS REPORT ZERO BIAS. ALSO, PLEASE STOP PUNCHING THE TERMINAL, MISS SYUEN."', style: 'ceo-admin', delay: 0.92 }
                    ]
                }
            ]
        }
    }
};

export const NKAS_DATA_URL = 'https://nkas.pages.dev/nk_data/nikkegg/characters.json';
export const NKAS_THUMB_BASE = 'https://nkas.pages.dev/characters';
export const NKAS_L2D_BASE = 'https://nkas-l2d.pages.dev/characters';
export const NKAS_SKINS_URL = 'https://nkas-l2d.pages.dev/characters.json';

export const EXTRA_NPCS = [
    { id: 'c561_00', name: 'Ziz', manufacturer: 'Pilgrim', squad: 'Four Beasts (NPC)' },
    { id: 'c560_00', name: 'Behemoth', manufacturer: 'Pilgrim', squad: 'Four Beasts (NPC)' },
    { id: 'c562_00', name: 'Leviathan', manufacturer: 'Pilgrim', squad: 'Four Beasts (NPC)' },
    { id: 'c563_00', name: 'Bahamut', manufacturer: 'Pilgrim', squad: 'Four Beasts (NPC)' },
    { id: 'c890_00', name: 'Papillon', manufacturer: 'Elysion', squad: 'Central Gov (NPC)' },
    { id: 'c236_00', name: 'Papillon (Reborn)', manufacturer: 'Elysion', squad: 'Central Gov (NPC)' },
    { id: 'c943_00', name: 'Liliweiss', manufacturer: 'Pilgrim', squad: 'Goddess (NPC)' },
    { id: 'c980_00', name: 'Hansel', manufacturer: 'Pilgrim', squad: 'Old Tales (NPC)' },
    { id: 'c981_00', name: 'Gretel', manufacturer: 'Pilgrim', squad: 'Old Tales (NPC)' }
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
    ABNORMAL: 'ABNORMAL'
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
    'Church_Inside.webp',
    'CleanBeach.webp',
    'CoinRushDrinkingZone.png',
    'CommandCenter_Night.jpg',
    'CruisePoolNight.jpg',
    'CrystalField_1.webp',
    'CrystalField_2.webp',
    'EdenLandingStrip.png',
    'GoddessStatue_Day.jpg',
    'GoddessStatue_Night.jpg',
    'Hotel_Night.jpg',
    'JailCorridor.jpg',
    'KrakenRockIsland_Night.jpg',
    'KrakenRockIsland_Sunset.jpg',
    'Laboratory.jpg',
    'LaboratoryCorridor_Night.jpg',
    'LogHouseIn_Night.jpg',
    'LogHouseIn_Sunset.jpg',
    'LostSector.jpg',
    'MissilisOffice.jpg',
    'Ocean.jpg',
    'Office_Day.jpg',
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
    ]
};

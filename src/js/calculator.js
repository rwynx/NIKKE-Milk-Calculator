import { randomBetween } from './randomizer.js';

export class Calculator {
    constructor(productionRules, characterProduction) {
        this.productionRules = productionRules;
        this.characterProduction = characterProduction;
    }

    getRangeForCharacter(character) {
        const idKey = character?.id;
        const nameKey = character?.name?.trim().toLowerCase();
        const config = this.characterProduction[idKey] || this.characterProduction[nameKey];

        if (!config) {
            return this.productionRules.random;
        }

        if (config.mode === 'custom' && typeof config.min === 'number' && typeof config.max === 'number') {
            return { min: config.min, max: config.max };
        }

        if (config.mode === 'profile' && this.productionRules[config.profile]) {
            return this.productionRules[config.profile];
        }

        return this.productionRules.random;
    }

    classify(output) {
        if (output >= 10) {
            return {
                tier: 'CONTAINMENT RISK',
                tierClass: 'tier-critical',
                notes: 'CRITICAL YIELD. Reinforce storage manifolds and alert Ark Logistics.'
            };
        }
        if (output >= 6) {
            return {
                tier: 'ARK RESERVE',
                tierClass: 'tier-high',
                notes: 'Exceptional yield logged. Output exceeds standard tactical thresholds.'
            };
        }
        if (output >= 3) {
            return {
                tier: 'HIGH YIELD',
                tierClass: 'tier-elevated',
                notes: 'Above-baseline output verified. Nominal containment efficiency.'
            };
        }
        if (output >= 1.2) {
            return {
                tier: 'STANDARD ISSUE',
                tierClass: 'tier-standard',
                notes: 'Parameters within expected Central Government variance.'
            };
        }
        return {
            tier: 'LOW OUTPUT',
            tierClass: 'tier-low',
            notes: 'Below-average yield detected. Recommend ration adjustment and rest.'
        };
    }

    runDiagnostic(character) {
        const baseRange = this.getRangeForCharacter(character);
        const isAnomaly = Math.random() < 0.1;

        let range = baseRange;
        if (isAnomaly) {
            // Flip expected range on anomaly so normal/low units can spike huge and titans can tank
            const forceLow = baseRange.min >= 8;
            const forceHigh = baseRange.max <= 1;
            const spikeHigh = forceHigh || (!forceLow && Math.random() < 0.72);
            range = spikeHigh ? { min: 7.8, max: 17.6 } : { min: 0.12, max: 0.68 };
        }

        const output = randomBetween(range.min, range.max, 2);
        const confidence = isAnomaly
            ? randomBetween(38.0, 68.5, 1)
            : randomBetween(86.0, 99.8, 1);
        const classification = this.classify(output);
        const isOil = Boolean(character?.isOilUnit);

        return {
            output,
            isAnomaly,
            isOil,
            rangeStr: isAnomaly ? 'ANOMALY' : `${baseRange.min.toFixed(1)}–${baseRange.max.toFixed(1)} L`,
            outputStr: `${output.toFixed(2)} L`,
            displayUnitSuffix: isOil ? 'OIL..?' : '',
            confidenceStr: `${confidence.toFixed(1)}%`,
            tier: classification.tier,
            tierClass: classification.tierClass,
            notes: isOil
                ? 'NON-BIOLOGICAL FLUID DETECTED: 10W-40 synthetic motor oil?! Please do not drink this, Commander.'
                : (isAnomaly
                    ? 'SENSOR MALFUNCTION: Reading wildly outside baseline profile. Recalibration advised.'
                    : classification.notes)
        };
    }
}

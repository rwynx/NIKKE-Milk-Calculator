export function randomBetween(min, max, decimals = 2) {
    const rand = Math.random() * (max - min) + min;
    const factor = 10 ** decimals;
    return Math.round(rand * factor) / factor;
}

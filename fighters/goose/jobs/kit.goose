import std;

enum Job {
    mix, nbody, matrix, sieve, sort, words, route, life, trees, shapes, lru, snapshots, parse, vm,
    markdown, squeeze, regex, bigint, json, digest, csv, base64, dates, files,
}

// What a job is given: the dice, which start as the seed, and its sizes.
struct Dice { x: u32, n: u32, rounds: u32 }

fn roll(x: u32) -> u32 { x * 1664525 + 1013904223 }

fn roll(dice: Dice&) -> u32 {
    dice.x = roll(dice.x);
    dice.x
}

fn word(dice: Dice&) -> u8[..6] {
    var word: u8[..6] = [];
    for _ in 3 + (dice.roll() >> 30) { word.push('a' + (dice.roll() >> 24 & 15) as u8); }
    word
}

fn fnv(bytes: u8[:]) -> u32 {
    var hash: u32 = 2166136261;
    for byte in bytes { hash = (hash ^ byte) * 16777619; }
    hash
}

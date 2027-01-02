import math;
import .kit;

// The constants of SHA-256 are the first bits of the roots of the first primes.
let SQUARE_ROOTS = roots(1.0 / 2);
let CUBE_ROOTS = roots(1.0 / 3);

fn roots(power: f64) -> u32[64] {
    var out: u32[64] = [0; 64];
    var n = 2;
    for &root in out {
        while !is_prime(n) { n++; }
        root = (fract(pow(n, power)) * 4294967296.0) as! u32;
        n++;
    }
    out
}

fn is_prime(n: i64) -> bool {
    for d in 2..isqrt(n) + 1 { if n % d == 0 { return false; } }
    true
}

fn sha256(data: u8[:]) -> u8[32] {
    var message: u8[>..] = [];
    message.append(data);
    message.push(128);
    message.push_n(0, (55 - data.len) % 64);
    let bits = data.len * 8;
    for i in 8 { message.push((bits >> (56 - i * 8) & 255) as u8); }
    var state: u32[8] = [0; 8];
    for &s, i in state { s = SQUARE_ROOTS[i]; }
    each_chunk(message, 64) { chunk, _ =>
        var w: u32[64] = [0; 64];
        for i in 16 {
            let word = chunk[i * 4..][..4];
            w[i] = (word[0] as u32) << 24 | (word[1] as u32) << 16 | (word[2] as u32) << 8 | word[3];
        }
        for i in 16..64 {
            let x = w[i - 15];
            let y = w[i - 2];
            w[i] = w[i - 16] + (rotr(x, 7) ^ rotr(x, 18) ^ x >> 3) + w[i - 7] +
                   (rotr(y, 17) ^ rotr(y, 19) ^ y >> 10);
        }
        var a = state[0];
        var b = state[1];
        var c = state[2];
        var d = state[3];
        var e = state[4];
        var f = state[5];
        var g = state[6];
        var h = state[7];
        for i in 64 {
            let t = h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + (e & f ^ ~e & g) + CUBE_ROOTS[i] + w[i];
            let u = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + (a & b ^ a & c ^ b & c);
            h = g;
            g = f;
            f = e;
            e = d + t;
            d = c;
            c = b;
            b = a;
            a = t + u;
        }
        state += [a, b, c, d, e, f, g, h];
    };
    var out: u8[32] = [0; 32];
    for i in 32 { out[i] = (state[i / 4] >> (24 - i % 4 * 8) & 255) as u8; }
    out
}

fn run(_: Job.digest, dice: Dice&) -> u32 {
    var data: u8[>..] = [];
    for _ in dice.n { data.push((dice.roll() >> 24) as u8); }
    var digest = sha256(data);
    for _ in dice.rounds { digest = sha256(digest); }
    var head: u32 = 0;
    for byte in digest[..4] { head = head << 8 | byte; }
    head
}

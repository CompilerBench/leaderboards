mod jobs

import arch.arm64
import arch.simd
import libc

macro words(reg to, reg data, imm at) -> quote {
    u32x4 $to = VLD [$data + $at]
    $to = simd.BSWAP32 $to
}

// The hash of blocks of 64 bytes at data goes to `to`. Its eight numbers are called a to h in the standard: a to d are in
// front here, e to h in back.
asm hash(ptr<num> sha, ptr<u8> data, i64 count, ptr<u8> to) {
    u32x4 front = VLD [sha + 256]
    u32x4 back = VLD [sha + 272]
block:
    old_front = front
    old_back = back
    @words(a, data, 0)
    @words(b, data, 16)
    @words(c, data, 32)
    @words(d, data, 48)
    i64 at = 0
rounds:
    // Four rounds with the words in a, which then become the ones that are needed sixteen rounds later.
    u32x4 sum = VLD [sha + at]
    sum = VADD sum, a
    old = front
    front = arm64.SHA256H front, back, sum
    back = arm64.SHA256H2 back, old, sum
    a = arm64.SHA256SU0 a, b
    u32x4 later = arm64.SHA256SU1 a, c, d
    a = b
    b = c
    c = d
    d = later
    at = ADD at, 16
    BLT at, 256, rounds
    front = VADD front, old_front
    back = VADD back, old_back
    data = ADD data, 64
    count = SUB count, 1
    BGT count, 0, block
    front = simd.BSWAP32 front
    back = simd.BSWAP32 back
    [to] = VST front
    [to + 16] = VST back
    RET
}

// The first 32 bits behind the point.
fn fraction(f64 x):num { return (x * 4294967296.0) as i64 as num }

// A number for each of the 64 rounds of SHA-256, from the cube roots of the first primes. Behind them the same from their
// square roots: it starts with the first eight of these.
fn sha256():[num] {
    var sha = list<num>(0, 128)
    int found = 0
    for int i = 2; found < 64; i += 1 {
        int divisor = 2
        for i % divisor != 0 { divisor += 1 }
        if divisor == i {
            sha[found] = fraction(libc.cbrt(i as f64))
            sha[found + 64] = fraction(libc.sqrt(i as f64))
            found += 1
        }
    }
    return sha
}

// What is hashed gets a 1 bit, zeros up to the end of a block and its length in bits. There is room for 72 more bytes.
fn text_t.pad(*self) {
    u64 size = self.len() as u64 * 8
    self.push(128)
    for self.len() % 64 != 56 { self.push(0) }
    self.write(8, flip(size))
}

fn digest(num dice, num n, num rounds):num {
    var sha = sha256()
    var data = text(n + 72)
    for num i = 0; i < n; i += 8 {
        data.write(8, tops(dice))
        dice = leap(dice, 8)
    }
    // Back to n bytes.
    data.more(n as int - data.len())
    data.pad()
    var last = text(64)
    last.more(32)
    last.pad()
    hash(&sha[0], &data[0], data.len() / 64, &last[0])
    for round in 0..rounds { hash(&sha[0], &last[0], 1, &last[0]) }
    return (flip(*(&last[0] as anyptr as ptr<u64>)) >> 32) as num
}

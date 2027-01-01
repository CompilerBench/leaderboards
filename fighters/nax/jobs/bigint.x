mod jobs

import arch.simd

// A number is a row of digits, the lowest first, and every digit stands for eight decimal ones.
const BASE = 100000000

// sums += digits * x, four digits at once, until there are no more than zeros behind them.
asm add(ptr<u64> sums, ptr<num> digits, i64 count, num x) {
    u32x4 xs = simd.SPLAT32 x
loop:
    u32x4 four = VLD [digits]
    u64x2 a = VLD [sums]
    u64x2 b = VLD [sums + 16]
    u64x2 low = simd.EXTMULLOU32 four, xs
    u64x2 high = simd.EXTMULHIU32 four, xs
    a = VADD a, low
    b = VADD b, high
    [sums] = VST a
    [sums + 16] = VST b
    digits = ADD digits, 16
    sums = ADD sums, 32
    count = SUB count, 4
    BGT count, 0, loop
    RET
}

// The digits from what is to be added up in each place. Zeros in front are none of them.
fn carry([u64] sums):[num] {
    var out = list<num>(0, sums.len() as num)
    int count = 0
    u64 rest = 0
    for i in 0..sums.len() {
        rest += sums[i]
        out[i] = (rest % BASE) as num
        rest /= BASE
        if out[i] > 0 { count = i + 1 }
    }
    return out[0..count]
}

fn multiply([num] a, [num] b):[num] {
    // 1800 products fit into one sum. Whole vectors need some room behind them.
    var sums = list<u64>(0, (a.len() + b.len() + 3) as num)
    for i in 0..a.len() { add(&sums[i], &b[0], b.len(), a[i]) }
    return carry(sums)
}

fn product(ptr<num> dice, num n):[num] {
    if n > 8 {
        var half = product(dice, n / 2)
        return multiply(half, product(dice, n - n / 2))
    }
    var sums = list<u64>(0, 13)
    sums[0] = 1
    for i in 0..n {
        num x = dice.roll() | 1
        u64 rest = 0
        for k in 0..10 {
            rest += sums[k] * x as u64
            sums[k] = rest % BASE
            rest /= BASE
        }
    }
    return carry(sums)
}

fn bigint(num dice, num n, num rounds):num {
    num total = 0
    for round in 0..rounds {
        pool.reset()
        var a = product(&dice, n)
        var b = product(&dice, n)
        // A digit may be one too large for a moment.
        b[0] += 1
        var row = multiply(a, b)
        num high = row.len() as num - 1
        var out = text(high * 8 + 8)
        out.number(row[high])
        for i in 0..high { out.digits(row[high - 1 - i], 8) }
        total.fold(out.view().hash())
    }
    return total
}

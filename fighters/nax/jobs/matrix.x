mod jobs

import arch.simd

macro step(reg sum, reg a, reg b, imm at) -> quote {
    f64x2 x = VLD [$a + $at]
    f64x2 y = VLD [$b + $at]
    $sum = simd.MULADDF64 x, y, $sum
}

// The sum of all a[i] * b[i], eight at once.
asm dot(ptr<f64> a, ptr<f64> b, i64 count):f64 {
    f64x2 s0 = 0
    f64x2 s1 = 0
    f64x2 s2 = 0
    f64x2 s3 = 0
loop:
    @step(s0, a, b, 0)
    @step(s1, a, b, 16)
    @step(s2, a, b, 32)
    @step(s3, a, b, 48)
    a = ADD a, 64
    b = ADD b, 64
    count = SUB count, 8
    BGT count, 0, loop
    s0 = VADD s0, s1
    s2 = VADD s2, s3
    s0 = VADD s0, s2
    f64 sum = simd.HSUMF64 s0
    RET sum
}

// A square of dice rolls. From one cell of a row to the next it is right places, and down places to the next row.
fn square(ptr<num> dice, num n, num right, num down):[f64] {
    var cells = list<f64>(0.0, n * (right + down))
    for i in 0..n {
        for j in 0..n { cells[i * down + j * right] = ((dice.roll() >> 8) % 1000) as f64 }
    }
    return cells
}

fn matrix(num dice, num n, num _):num {
    // Rows have zeros behind them, up to a number that eight divides.
    num row = (n + 7) / 8 * 8
    var a = square(&dice, n, 1, row)
    // This one is turned, so that its columns are read as rows.
    var b = square(&dice, n, row, 1)
    num total = 0
    for i in 0..n {
        for j in 0..n { total.fold(dot(&a[i * row], &b[j * row], row as int) as num) }
    }
    return total
}

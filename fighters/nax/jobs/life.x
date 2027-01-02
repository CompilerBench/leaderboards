mod jobs

import arch.simd

// Adds sixteen cells to those in sum.
macro add(reg sum, reg cells, imm at) -> quote {
    u8x16 more = VLD [$cells + $at]
    $sum = VADD $sum, more
}

// One row of the next round, sixteen cells at once. A cell lives when it has three neighbours, or when it lives and has two.
asm grow(ptr<u8> grid, ptr<u8> next, i64 row, i64 left) {
    above = SUB grid, row
    below = ADD grid, row
    num number = 1
    u8x16 one = simd.SPLAT8 number
    number = 3
    u8x16 three = simd.SPLAT8 number
loop:
    u8x16 near = VLD [grid - 1]
    @add(near, grid, 1)
    @add(near, above, -1)
    @add(near, above, 0)
    @add(near, above, 1)
    @add(near, below, -1)
    @add(near, below, 0)
    @add(near, below, 1)
    u8x16 alive = VLD [grid]
    near = VOR near, alive
    near = simd.EQ8 near, three
    near = VAND near, one
    [next] = VST near
    above = ADD above, 16
    below = ADD below, 16
    grid = ADD grid, 16
    next = ADD next, 16
    left = SUB left, 16
    BGT left, 0, loop
    RET
}

fn life(num dice, num size, num rounds):num {
    // A frame of one cell around the square repeats the cells of the other side.
    num end = size + 1
    num row = size + 2
    var grid = list<u8>(0, row * row + 16)
    var next = list<u8>(0, row * row + 16)
    for y in 1..end {
        for x in 1..end {
            grid[y * row + x] = dice.roll() >> 30 == 0 ? 1 : 0
        }
    }
    for round in 0..rounds {
        for y in 1..end {
            grid[y * row] = grid[y * row + size]
            grid[y * row + end] = grid[y * row + 1]
        }
        for x in 0..row {
            grid[x] = grid[size * row + x]
            grid[end * row + x] = grid[row + x]
        }
        for y in 1..end { grow(&grid[y * row + 1], &next[y * row + 1], row as int, size as int) }
        (grid, next) = (next, grid)
    }
    num total = 0
    for y in 1..end {
        for x in 1..end { total.fold(grid[y * row + x] as num) }
    }
    return total
}

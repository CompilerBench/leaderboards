import .kit;

// A cell lives on when it and its eight neighbours are three, or four with it.
// `near` has every column's sum of three, with the far edge repeated on each side.
fn step(grid: u8[:], out: u8[:], size: u32) {
    var near: u8[>..] = [];
    near.resize(size + 2, 0);
    for y in size {
        let above = grid[(y + size - 1) % size * size..][..size];
        let row = grid[y * size..][..size];
        let below = grid[(y + 1) % size * size..][..size];
        for x in size { near[x + 1] = above[x] + row[x] + below[x]; }
        near[0] = near[size];
        near[size + 1] = near[1];
        let next = out[y * size..][..size];
        for x in size {
            let sum = near[x] + near[x + 1] + near[x + 2];
            next[x] = if sum == 3 || sum == 4 && row[x] == 1 { 1 } else { 0 };
        }
    }
}

fn run(_: Job.life, dice: Dice&) -> u32 {
    var grid: u8[>..] = [];
    for _ in dice.n * dice.n { grid.push(if dice.roll() >> 30 == 0 { 1 } else { 0 }); }
    var next = copy(grid);
    for _ in dice.rounds {
        step(grid, next, dice.n);
        copy_from(grid, next);
    }
    var total: u32 = 0;
    for cell in grid { total = total * 31 + cell; }
    total
}

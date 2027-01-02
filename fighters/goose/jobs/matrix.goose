import .kit;

fn run(_: Job.matrix, dice: Dice&) -> u32 {
    let n = dice.n;
    fn table() -> f64[>..] {
        build<f64>() { out => for _ in n * n { out.push((dice.roll() >> 8) % 1000); } }
    }
    let a = table();
    let b = table();
    var total: u32 = 0;
    for i in n {
        var row: f64[>..] = [];
        row.resize(n, 0);
        for factor, k in a[i * n..][..n] {
            for x, j in b[k * n..][..n] { row[j] += factor * x; }
        }
        for cell in row { total = total * 31 + cell as u32; }
    }
    total
}

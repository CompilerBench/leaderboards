import .kit;

fn run(_: Job.sieve, dice: Dice&) -> u32 {
    var crossed: bool[>..] = [];
    crossed.resize(dice.n + dice.x % 1000 + 1, false);
    var total: u32 = 0;
    for i in 2..crossed.len {
        if crossed[i] { continue; }
        total = total * 31 + i as u32;
        var k = i * i;
        while k <= crossed.len {
            crossed[k] = true;
            k += i;
        }
    }
    total
}

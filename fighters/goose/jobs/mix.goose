import .kit;

fn run(_: Job.mix, dice: Dice&) -> u32 {
    var x = dice.x;
    for i in dice.n {
        x = (x ^ x >> 13) * 1597334677;
        x = (x ^ x >> 15) + (i ^ 2654435761);
    }
    x
}

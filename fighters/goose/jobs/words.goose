import dictionary;
import .kit;

fn run(_: Job.words, dice: Dice&) -> u32 {
    var counts = dictionary<u8[..6], u32> {};
    for _ in dice.n { counts.update(dice.word(), 0) { it += 1; }; }
    var total: u32 = 0;
    counts.each() { word, count => total += fnv(word) * count * count; };
    total ^ counts.count as u32
}

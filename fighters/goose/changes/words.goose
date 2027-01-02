import dictionary;
import .kit;

struct Tally { word: u8[..6], count: u32 }

fn run(_: Job.words, dice: Dice&) -> u32 {
    var counts = dictionary<u8[..6], u32> {};
    for _ in dice.n { counts.update(dice.word(), 0) { it += 1; }; }
    var entries: Tally[>..] = [];
    counts.each() { word, count => entries.push(Tally { word, count }); };
    sort(entries) { a, b => a.count > b.count || a.count == b.count && compare(a.word, b.word) < 0 };
    var total: u32 = 0;
    for entry in entries[..10] { total = total * 31 + fnv(entry.word) + entry.count; }
    total
}

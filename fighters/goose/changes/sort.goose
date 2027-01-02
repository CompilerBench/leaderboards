import .kit;

struct Record { key: u32, id: u32 }

fn run(_: Job.sort, dice: Dice&) -> u32 {
    var records: Record[>..] = [];
    for id in dice.n { records.push(Record { dice.roll() >> 20, id }); }
    stable_sort(records) { a, b => a.key < b.key || a.key == b.key && a.id > b.id };
    var total: u32 = 0;
    for r in records { total = total * 31 + (r.id ^ r.key); }
    total
}

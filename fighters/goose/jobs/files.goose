import os;
import .kit;

fn run(_: Job.files, dice: Dice&) -> u32 {
    let path = "chore.txt";
    var lines: u8[>..] = [];
    for _ in dice.n { format(lines, dice.word(), "\n"); }
    write_file(path, lines);
    var text: u8[>..] = [];
    read_file(path, text);
    delete_file(path);
    var total: u32 = 0;
    each_split(trim_end(text), '\n') { total = total * 31 + fnv(it); };
    total
}

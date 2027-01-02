import regex;
import .kit;

fn letter(dice: Dice&) -> u8[>..] {
    var out: u8[>..] = [];
    for i in dice.n {
        if i > 0 { out.push(' '); }
        let kind = dice.roll() >> 30;
        format(out, dice.word());
        if kind % 2 == 0 { format(out, dice.roll() >> 20 & 255); }
        if kind < 3 {
            format(out, "@", dice.word(), ".");
            out.append(if kind == 2 { "xyz" } else { ["com", "org", "net"][dice.roll() % 3] });
        }
    }
    out
}

fn run(_: Job.regex, dice: Dice&) -> u32 {
    let pattern = regex::compile("[a-z]+[0-9]+@[a-z]+\\.(?:com|org|net)");
    var total: u32 = 0;
    regex::each_match(pattern, letter(dice)) { _, end => total = total * 31 + end as u32; };
    total
}

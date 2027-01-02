import csv;
import .kit;

let CITIES = ["cairo", "lima", "oslo", "tokyo"];

fn table(dice: Dice&) -> u8[>..] {
    var out: u8[>..] = [];
    out.append("city,note,amount\n");
    for _ in dice.n {
        let city = CITIES[dice.roll() >> 30];
        let quoted = dice.roll() >> 31;
        var note = str(dice.word());
        if quoted > 0 { format(note, ", \"", dice.word(), "\""); }
        format(out, city, ",");
        csv::format_field(out, note);
        let amount = dice.roll() >> 20;
        out.push(',');
        if dice.roll() >> 29 > 0 { format(out, amount); } else { out.append("n/a"); }
        out.push('\n');
    }
    out
}

fn run(_: Job.csv, dice: Dice&) -> u32 {
    var sums: u32[4] = [0; 4];
    var row = 0;
    var bad: u32[>..] = [];
    csv::each_record(table(dice)) { fields =>
        if row > 0 {
            var note: u8[>..] = [];
            format_replaced(note, fields[1], "\"\"", "\"");
            let amount, ok = parse_int(fields[2]);
            if ok { sums[CITIES.position(fields[0])] += (amount + note.len) as u32; } else { bad.push(row as u32); }
        }
        row++;
    };
    var total: u32 = 0;
    for sum in sums { total = total * 31 + sum; }
    for number in bad { total = total * 31 + number; }
    total
}

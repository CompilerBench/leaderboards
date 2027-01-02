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
        format(out, ",", dice.roll() >> 20, "\n");
    }
    out
}

fn run(_: Job.csv, dice: Dice&) -> u32 {
    var sums: u32[4] = [0; 4];
    var row = 0;
    csv::each_record(table(dice)) { fields =>
        if row > 0 {
            var note: u8[>..] = [];
            format_replaced(note, fields[1], "\"\"", "\"");
            let amount = parse_int(fields[2]);
            sums[CITIES.position(fields[0])] += (amount + note.len) as u32;
        }
        row++;
    };
    var total: u32 = 0;
    for sum in sums { total = total * 31 + sum; }
    total
}

import json;
import .kit;

fn run(_: Job.json, dice: Dice&) -> u32 {
    var text: u8[>..] = [];
    var w = json::Writer { text, .. };
    w.write_array() {
        for id in dice.n {
            w.write_object() {
                w.write_key("id");
                w.write_int(id);
                w.write_key("name");
                w.write_string(dice.word());
                w.write_key("score");
                w.write_int(dice.roll() >> 12);
                w.write_key("good");
                w.write_bool(dice.roll() >> 31 == 1);
                w.write_key("tags");
                w.write_array() { for _ in dice.roll() >> 30 { w.write_string(dice.word()); } };
            };
        }
    };

    var total: u32 = 0;
    var r = json::reader(text);
    r.each_element() {
        var score: u32 = 0;
        r.each_member() { key =>
            if key == "id" { total = total * 31 + r.read_int() as u32; }
            else if key == "name" { total += r.read_string(text).len as u32; }
            else if key == "score" { score = r.read_int() as u32; }
            else if key == "good" { if r.read_bool() { total += score; } }
            else if key == "tags" { r.each_element() { r.read_string(text); total += 1; }; }
        };
    };
    if r.finish() { total } else { 0 }
}

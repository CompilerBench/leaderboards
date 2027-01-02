import base64;
import .kit;

fn run(_: Job.base64, dice: Dice&) -> u32 {
    var data: u8[>..] = [];
    for _ in dice.n { data.push((dice.roll() >> 24) as u8); }
    var text: u8[>..] = [];
    base64::encode(text, data);
    var back: u8[>..] = [];
    if base64::decode(back, text) && back == data { fnv(text) } else { 0 }
}

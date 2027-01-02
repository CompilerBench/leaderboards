import time;
import .kit;

fn run(_: Job.dates, dice: Dice&) -> u32 {
    var total: u32 = 0;
    for _ in dice.n {
        let days: i64 = dice.roll() % 40000;
        var stamp: u8[>..] = [];
        time::format_time(stamp, days * 86400);
        if time::parse_time(stamp) != days * 86400 { return 0; }
        let weekday = (time::weekday(days) + 6) % 7 + 1;
        total = total * 31 + fnv(str(stamp[..10], " ", weekday));
    }
    total
}

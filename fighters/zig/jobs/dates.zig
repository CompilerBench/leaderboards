const ep = @import("std").time.epoch;
const k = @import("kit.zig");

fn p2(b: []u8, v: u32) void { b[0] = '0' + @as(u8, @intCast(v / 10)); b[1] = '0' + @as(u8, @intCast(v % 10)); }

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    var total: u32 = 0;
    for (0..n) |_| {
        const day = k.roll(&d) % 40000;
        const yd = (ep.EpochDay{ .day = day }).calculateYearDay();
        const md = yd.calculateMonthDay();
        var b = [12]u8{ 0, 0, 0, 0, '-', 0, 0, '-', 0, 0, ' ', '0' + @as(u8, @intCast((day + 3) % 7 + 1)) };
        p2(b[0..2], yd.year / 100); p2(b[2..4], yd.year % 100); p2(b[5..7], md.month.numeric()); p2(b[8..10], md.day_index + 1);
        const y: u16 = @intCast(k.num(b[0..4]));
        var back = k.num(b[8..10]) - 1;
        for (ep.epoch_year..y) |v| back += ep.getDaysInYear(@intCast(v));
        for (1..k.num(b[5..7])) |v| back += ep.getDaysInMonth(y, @enumFromInt(v));
        if (back != day) return 0;
        total = k.fold(total, k.fnv(&b));
    }
    return total;
}

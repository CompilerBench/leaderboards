const std = @import("std");
const k = @import("kit.zig");

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    var o = k.Buf.init(@as(usize, n) * 96 + 16);
    defer o.deinit();
    o.put('[');
    for (0..n) |id| {
        if (id > 0) o.put(',');
        o.cat("{\"id\":"); o.dec(k.u(id));
        o.cat(",\"name\":\""); o.say(&d);
        o.cat("\",\"score\":"); o.dec(k.roll(&d) >> 12);
        o.cat(if (k.roll(&d) >> 31 != 0) ",\"good\":true,\"tags\":[" else ",\"good\":false,\"tags\":[");
        for (0..k.roll(&d) >> 30) |j| { if (j > 0) o.put(','); o.put('"'); o.say(&d); o.put('"'); }
        o.cat("]}");
    }
    o.put(']');
    var sc = std.json.Scanner.initCompleteInput(std.heap.page_allocator, o.p[0..o.n]);
    defer sc.deinit();
    var total: u32 = 0;
    _ = sc.next() catch unreachable;
    while ((sc.next() catch unreachable) != .array_end) {
        var id: u32 = 0; var nl: u32 = 0; var score: u32 = 0; var tags: u32 = 0; var good = false;
        while (true) {
            const key = sc.next() catch unreachable;
            if (key == .object_end) break;
            switch (key.string[0]) {
                'i' => id = k.num((sc.next() catch unreachable).number),
                'n' => nl = k.u((sc.next() catch unreachable).string.len),
                's' => score = k.num((sc.next() catch unreachable).number),
                'g' => good = (sc.next() catch unreachable) == .true,
                't' => { _ = sc.next() catch unreachable; while ((sc.next() catch unreachable) != .array_end) tags += 1; },
                else => unreachable,
            }
        }
        total = k.fold(total, id +% nl +% tags +% (if (good) score else 0));
    }
    return total;
}

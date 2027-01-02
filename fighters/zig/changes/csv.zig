const std = @import("std");
const k = @import("kit.zig");
const cities = [4][]const u8{ "cairo", "lima", "oslo", "tokyo" };

fn cell(o: *k.Buf, s: []const u8, end: u8) void {
    if (std.mem.findAny(u8, s, "\",") != null) {
        o.put('"');
        for (s) |c| { if (c == '"') o.put('"'); o.put(c); }
        o.put('"');
    } else o.cat(s);
    o.put(end);
}

fn field(src: []const u8, at: *usize, out: []u8) []const u8 {
    var i = at.*; var n: usize = 0;
    if (src[i] == '"') {
        i += 1;
        while (src[i] != '"' or (i + 1 < src.len and src[i + 1] == '"')) : (i += 1) { if (src[i] == '"') i += 1; out[n] = src[i]; n += 1; }
        i += 1;
    } else while (i < src.len and src[i] != ',' and src[i] != '\n') : (i += 1) { out[n] = src[i]; n += 1; }
    at.* = i + @intFromBool(i < src.len);
    return out[0..n];
}

pub fn run(seed: u32, n: u32) u32 {
    var d = seed; var o = k.Buf.init(@as(usize, n) * 32 + 32); defer o.deinit();
    o.cat("city,note,amount\n");
    var nb: [32]u8 = undefined;
    for (0..n) |_| {
        const city = cities[k.roll(&d) >> 30]; const q = k.roll(&d) >> 31 != 0; var nl = k.word(&d, &nb);
        if (q) { @memcpy(nb[nl .. nl + 3], ", \""); nl += 3 + k.word(&d, nb[nl + 3 ..].ptr); nb[nl] = '"'; nl += 1; }
        cell(&o, city, ','); cell(&o, nb[0..nl], ',');
        const val = k.roll(&d) >> 20;
        if (k.roll(&d) >> 29 == 0) o.cat("n/a") else o.dec(val);
        o.put('\n');
    }
    var sums: [4]u32 = @splat(0); var bad: u32 = 0; var m: u32 = 1; var at: usize = 17; var cb: [16]u8 = undefined; var ab: [16]u8 = undefined;
    const src = o.p[0..o.n]; var r: u32 = 1;
    while (r <= n) : (r += 1) {
        const c = field(src, &at, &cb); const note = field(src, &at, &nb); const amt = field(src, &at, &ab);
        if (amt[0] == 'n') { bad = k.fold(bad, r); m *%= 31; continue; }
        var ci: usize = 0; while (!std.mem.eql(u8, c, cities[ci])) ci += 1;
        sums[ci] +%= k.num(amt) +% k.u(note.len);
    }
    var total: u32 = 0;
    for (sums) |s| total = k.fold(total, s);
    return total *% m +% bad;
}

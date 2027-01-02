const k = @import("kit.zig");
const Spot = struct { lo: u8 = 0, hi: u8 = 0, bef: u64 = 0 };

fn grp(sp: *[32]Spot, ns: *usize, p: []const u8, i: *usize, bef: u64) u64 {
    var ends: u64 = 0; var now = bef;
    while (i.* < p.len) {
        var c = p[i.*]; i.* += 1;
        if (c == ')') break;
        if (c == '(') { now = grp(sp, ns, p, i, now); } else if (c == '|') { ends |= now; now = bef; } else if (c == '+') { sp[ns.* - 1].bef |= now; } else {
            var hi = c;
            if (c == '[') { c = p[i.*]; i.* += 1; if (p[i.*] == '-') { i.* += 1; hi = p[i.*]; i.* += 1; } else hi = c; i.* += 1; }
            sp[ns.*] = .{ .lo = c, .hi = hi, .bef = now }; now = @as(u64, 1) << @intCast(ns.*); ns.* += 1;
        }
    }
    return ends | now;
}

pub fn run(seed: u32, n: u32) u32 {
    const tld = [3][]const u8{ "com", "org", "net" };
    var d = seed; var o = k.Buf.init(@as(usize, n) * 21 + 16); defer o.deinit();
    for (0..n) |i| {
        if (i > 0) o.put(' ');
        const kind = k.roll(&d) >> 30; o.say(&d);
        if (kind & 1 == 0) o.dec(k.roll(&d) >> 20 & 255);
        if (kind < 3) { o.put('@'); o.say(&d); o.put('.'); o.cat(if (kind == 2) "xyz" else tld[k.roll(&d) % 3]); }
    }
    var sp: [32]Spot = @splat(.{}); var ns: usize = 1; var pi: usize = 0;
    const ends = grp(&sp, &ns, "[a-z]+[0-9]+@[a-z]+[.](com|org|net)", &pi, 1);
    var st: [32]u64 = @splat(0); st[0] = 1;
    var to: [32][128]u8 = undefined; var m: usize = 1; var i: usize = 0;
    while (i < m) : (i += 1) {
        const bef = if (st[i] & ends != 0) @as(u64, 1) else st[i];
        var aft: [128]u64 = @splat(0);
        for (1..ns) |j| if (sp[j].bef & bef != 0) for (sp[j].lo .. @as(usize, sp[j].hi) + 1) |c| { aft[c] |= @as(u64, 1) << @intCast(j); };
        for (0..128) |c| {
            const t = aft[c] | 1; var q: usize = 0;
            while (q < m and st[q] != t) q += 1;
            if (q == m) { st[m] = t; m += 1; }
            to[i][c] = @intCast(q);
        }
    }
    var s: u8 = 0; var total: u32 = 0;
    for (o.p[0..o.n], 1..) |c, idx| { s = to[s][c]; if (st[s] & ends != 0) total = k.fold(total, k.u(idx)); }
    return total;
}

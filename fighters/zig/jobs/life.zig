const k = @import("kit.zig");
const V = @Vector(16, u8);
inline fn ld(p: []const u8, i: usize) V { return p[i..][0..16].*; }
inline fn hs(p: []const u8, i: usize) V { return ld(p, i - 1) +% ld(p, i) +% ld(p, i + 1); }

pub fn run(seed: u32, width: u32, rounds: u32) u32 {
    var d = seed;
    const sz: usize = width; const st = (sz + 17) & ~@as(usize, 15);
    var g = k.alloc(u8, (sz + 2) * st + 16); var alt = k.alloc(u8, (sz + 2) * st + 16);
    defer { k.free(alt); k.free(g); }
    for (1..sz + 1) |y| for (1..sz + 1) |x| { g[y * st + x] = @intFromBool(k.roll(&d) >> 30 == 0); };
    const three: V = @splat(3); const one: V = @splat(1); const zero: V = @splat(0);
    for (0..rounds) |_| {
        for (1..sz + 1) |y| { g[y * st] = g[y * st + sz]; g[y * st + sz + 1] = g[y * st + 1]; }
        @memcpy(g[0 .. sz + 2], g[sz * st .. sz * st + sz + 2]);
        @memcpy(g[(sz + 1) * st .. (sz + 1) * st + sz + 2], g[st .. st + sz + 2]);
        var x: usize = 0;
        while (x < sz) : (x += 16) {
            var pi = 1 + x; var oi = st + 1 + x;
            var a = hs(g, pi); var r = hs(g, pi + st);
            for (0..sz) |_| {
                const b = hs(g, pi + 2 * st); const c = ld(g, pi + st);
                alt[oi..][0..16].* = @select(u8, ((a +% r +% b -% c) | c) == three, one, zero);
                a = r; r = b; pi += st; oi += st;
            }
        }
        const t = g; g = alt; alt = t;
    }
    var total: u32 = 0;
    for (1..sz + 1) |y| for (1..sz + 1) |x| { total = k.fold(total, g[y * st + x]); };
    return total;
}

const k = @import("kit.zig");
const R = struct { to: u32, cost: u32 };
const S = struct { at: u32, link: u32 };

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    const rd = k.alloc([5]R, n); const best = k.alloc(u32, n);
    var cap: usize = @as(usize, n) * 4 + 16; var st = k.alloc(S, cap);
    defer { k.free(st); k.free(best); k.free(rd); }
    for (0..n) |i| {
        for (0..4) |j| rd[i][j] = .{ .to = k.roll(&d) % n, .cost = 1 + (k.roll(&d) >> 24) };
        rd[i][4] = .{ .to = k.u((i + 1) % n), .cost = 200 };
    }
    @memset(best, 0xffffffff); best[0] = 0; st[1] = .{ .at = 0, .link = 0 };
    var used: u32 = 2; var ring: [512]u32 = @splat(0); ring[0] = 1;
    var far: u32 = 0; var emp: u32 = 0;
    while (emp < 512) : ({ far += 1; emp += 1; }) while (ring[far & 511] != 0) {
        emp = 0; const s = st[ring[far & 511]]; ring[far & 511] = s.link;
        if (best[s.at] != far) continue;
        for (rd[s.at]) |r| {
            const dist = far + r.cost;
            if (dist < best[r.to]) {
                best[r.to] = dist;
                if (used == cap) { cap *= 2; st = k.grow(S, st, cap); }
                st[used] = .{ .at = r.to, .link = ring[dist & 511] }; ring[dist & 511] = used; used += 1;
            }
        }
    };
    var total: u32 = 0;
    for (best) |v| total = k.fold(total, v);
    return total;
}

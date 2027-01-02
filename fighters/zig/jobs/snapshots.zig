const k = @import("kit.zig");
const N = struct { key: u32, l: u32, r: u32 };

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    const nd = k.alloc(N, n + 1); defer k.free(nd);
    var first: [8192]u32 = @splat(0);
    for (1..n + 1) |ii| {
        const i = k.u(ii); const key = k.roll(&d) >> 12; var id: u32 = 1;
        inline for (0..3) |j| { const sl = (1048576 | key) >> @intCast(16 - 4 * j); if (first[sl] == 0) first[sl] = i else id = first[sl]; }
        if (i == 1) { nd[1].key = key; continue; }
        while (true) {
            const nk = nd[id].key; if (key == nk) break;
            const side = if (key < nk) &nd[id].l else &nd[id].r;
            if (side.* == 0) { side.* = i; nd[i].key = key; break; }
            id = side.*;
        }
    }
    var total: u32 = 0;
    for (0..n) |_| {
        const ver = k.roll(&d) % n + 1; const key = k.roll(&d) >> 12; var id: u32 = 1;
        inline for (0..3) |j| { const p = first[(1048576 | key) >> @intCast(16 - 4 * j)]; if (p != 0 and p <= ver) id = p; }
        while (true) { const nk = nd[id].key; const to = if (key < nk) nd[id].l else nd[id].r; if (key == nk or to == 0 or to > ver) break; id = to; }
        total = k.fold(total, nd[id].key);
    }
    return total;
}

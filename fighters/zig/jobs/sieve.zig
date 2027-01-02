const k = @import("kit.zig");
inline fn set(cr: []u32, x: u32) void { cr[x >> 5] |= @as(u32, 1) << @truncate(x); }

pub fn run(seed: u32, n: u32) u32 {
    const top = n +% seed % 1000;
    if (top < 3) return if (top == 2) 2 else 0;
    var total = k.fold(2, 3);
    const pairs = (top - 1) / 6;
    const last = 2 * pairs + @intFromBool(top - 6 * pairs >= 5);
    const words: usize = (last >> 5) + 1;
    const cr = k.alloc(u32, words); defer k.free(cr);
    const fill: usize = @min(words, 385);
    for (1..fill * 32) |idx| { const i = k.u(idx); const p = 3 * i + 1 + (i & 1); if (p % 5 == 0 or p % 7 == 0 or p % 11 == 0) set(cr, i); }
    for (fill..words) |w| cr[w] = cr[w - fill];
    cr[0] = (cr[0] & ~@as(u32, 15)) | 1;
    var i: u32 = 4;
    while (i <= last) : (i += 1) {
        const p = 3 * i + 1 + (i & 1);
        if (p > 65535 or p * p > top) break;
        if (cr[i >> 5] & (@as(u32, 1) << @truncate(i)) != 0) continue;
        const gap = ((if (i & 1 != 0) @as(u32, 2) else 4) * p + 1) / 3;
        var j = p * p / 3;
        if (last >= gap) { const lim = last - gap; while (j <= lim) : (j += 2 * p) { set(cr, j); set(cr, j + gap); } }
        if (j <= last) set(cr, j);
    }
    if (last & 31 < 31) cr[words - 1] |= ~@as(u32, 0) << @truncate((last & 31) + 1);
    for (0..words) |w| {
        var b = ~cr[w];
        while (b != 0) : (b &= b - 1) { const idx = k.u(w << 5) + @ctz(b); total = k.fold(total, 3 * idx + 1 + (idx & 1)); }
    }
    return total;
}

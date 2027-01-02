const k = @import("kit.zig");

pub fn run(seed: u32, n: u32) u32 {
    var d = seed; var sz: usize = 16;
    while (sz <= n) sz <<= 1;
    const tab = k.alloc(u64, sz); const hs = k.alloc(u32, sz);
    defer { k.free(hs); k.free(tab); }
    for (0..n) |_| {
        const len: u6 = @intCast(3 + (k.roll(&d) >> 30));
        var h: u32 = 2166136261; var w: u64 = 0;
        for (0..len) |_| { const c = 'a' + ((k.roll(&d) >> 24) & 15); w = (w << 8) | c; h = (h ^ c) *% 16777619; }
        w <<= (6 - len) * 8;
        var at: usize = h & (sz - 1);
        while (tab[at] != 0 and ((tab[at] ^ w) << 16) != 0) at = (at + 1) & (sz - 1);
        tab[at] = (tab[at] | w) -% (@as(u64, 1) << 48); hs[at] = h;
    }
    var total: u32 = 0;
    for (0..10) |_| {
        const t = k.take(tab);
        const c: u32 = @as(u16, 0) -% @as(u16, @truncate(t.v >> 48));
        if (t.v != 0) total = k.fold(total, hs[t.i] +% c);
    }
    return total;
}

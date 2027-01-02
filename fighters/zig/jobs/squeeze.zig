const k = @import("kit.zig");

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    const data = k.alloc(u8, n + 8); const pk = k.alloc(u8, n + 16);
    defer { k.free(pk); k.free(data); }
    var w: [32]u64 = @splat(0);
    for (0..n) |i| { const a = k.roll(&d); const b: u8 = @intCast((a & k.roll(&d)) >> 28); data[i] = b; w[b] = (w[b] | b) + 32; }
    var par: [32]u32 = @splat(0); var top: usize = 16;
    while (top < 31) : (top += 1) {
        const l = k.take(w[0..top]).v; const r = k.take(w[0..top]).v;
        if (r == 0) break;
        par[@intCast(l & 31)] = k.u(top * 2); par[@intCast(r & 31)] = k.u(top * 2 + 1);
        w[top] = (((l >> 5) + (r >> 5)) << 5) | top;
    }
    var cb: [32]u32 = @splat(0); var cl: [32]u6 = @splat(0); var hi: u6 = 0; var j = top;
    while (j > 0) {
        j -= 1;
        if (par[j] != 0) { const p = par[j] >> 1; cb[j] = (cb[p] << 1) | (par[j] & 1); cl[j] = cl[p] + 1; if (j < 16 and cl[j] > hi) hi = cl[j]; }
    }
    var hold: u64 = 0; var held: u6 = 0; var out: usize = 0; var i: usize = 0;
    while (i < n) {
        for (0..@min(n - i, 3)) |_| { const c = data[i]; i += 1; hold = (hold << cl[c]) | cb[c]; held += cl[c]; }
        const v = @byteSwap(hold << @intCast(@as(u7, 64) - held));
        @memcpy(pk[out .. out + 8], @as(*const [8]u8, @ptrCast(&v)));
        out += held >> 3; held &= 7;
    }
    const bits = k.u(out * 8 + held); const sh: u6 = @intCast(@as(u7, 64) - hi);
    const lut = k.alloc(u16, @as(usize, 1) << hi); defer k.free(lut);
    for (0..16) |sym| if (cl[sym] != 0) {
        const s = hi - cl[sym];
        for (@as(usize, cb[sym]) << s .. (@as(usize, cb[sym]) + 1) << s) |idx| lut[idx] = (@as(u16, cl[sym]) << 8) | @as(u16, @intCast(sym));
    };
    var inp: usize = 0; var bit: u6 = 0; var bad: u8 = 0; i = 0;
    while (i < n) {
        var raw: u64 = undefined; @memcpy(@as(*[8]u8, @ptrCast(&raw)), pk[inp .. inp + 8]);
        var v = @byteSwap(raw) << bit;
        for (0..@min(n - i, 3)) |_| { const e = lut[v >> sh]; const b: u6 = @intCast(e >> 8); bad |= @as(u8, @truncate(e)) ^ data[i]; i += 1; v <<= b; bit += b; }
        inp += bit >> 3; bit &= 7;
    }
    return if (bad == 0) k.fnv(pk[0 .. (bits + 7) / 8]) ^ bits else 0;
}

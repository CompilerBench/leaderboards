const big = @import("std").math.big;
const k = @import("kit.zig");
const Mut = big.int.Mutable;
const Big = big.int.Const;
const L = big.Limb;
const B18: u128 = 1_000_000_000_000_000_000;

fn prod(d: *u32, n: u32, p: []L, off: *usize, sc: []L) Mut {
    if (n <= 8) {
        var m = Mut.init(p[off.* .. off.* + 6], 1);
        off.* += 6;
        var i: u32 = 0;
        while (i < n) : (i += 1) {
            var v: u128 = k.roll(d) | 1;
            var g: u32 = 0;
            while (g < 3 and i + 1 < n) : (g += 1) { i += 1; v *= k.roll(d) | 1; }
            var tl: [3]L = undefined;
            m.mul(m.toConst(), Mut.init(&tl, v).toConst(), sc, null);
        }
        return m;
    }
    const a = prod(d, n / 2, p, off, sc);
    const b = prod(d, n - n / 2, p, off, sc);
    var dst = Mut.init(p[off.* .. off.* + a.len + b.len + 1], 0);
    off.* += a.len + b.len + 1;
    dst.mul(a.toConst(), b.toConst(), sc, null);
    return dst;
}

fn put(v0: u64, o: []u8, pos: *usize, pad: bool) void {
    var v = v0; var t: [18]u8 = undefined; var i: usize = 0;
    while (v > 0 or i < (if (pad) @as(usize, 18) else 1)) : (i += 1) { t[i] = '0' + @as(u8, @intCast(v % 10)); v /= 10; }
    while (i > 0) { i -= 1; o[pos.*] = t[i]; pos.* += 1; }
}

fn dec(val: Big, pw: []const Big, l: usize, pad: bool, o: []u8, pos: *usize, dp: []L, off: usize, sc: []L) void {
    if (l == 0) {
        const x = (@as(u128, if (val.limbs.len > 1) val.limbs[1] else 0) << 64) | (if (val.limbs.len > 0) val.limbs[0] else 0);
        const q: u64 = @intCast(x / B18); const r: u64 = @intCast(x % B18);
        if (q > 0 or pad) { put(q, o, pos, pad); put(r, o, pos, true); } else put(r, o, pos, false);
        return;
    }
    const p = pw[l];
    if (val.order(p) == .lt) {
        if (pad) { const w = @as(usize, 18) << @intCast(l); @memset(o[pos.* .. pos.* + w], '0'); pos.* += w; }
        dec(val, pw, l - 1, pad, o, pos, dp, off, sc);
        return;
    }
    const ql = val.limbs.len + 2; const rl = p.limbs.len + 2;
    var q = Mut.init(dp[off .. off + ql], 0); var r = Mut.init(dp[off + ql .. off + ql + rl], 0);
    q.divTrunc(&r, val, p, sc);
    dec(q.toConst(), pw, l - 1, pad, o, pos, dp, off + ql + rl, sc);
    dec(r.toConst(), pw, l - 1, true, o, pos, dp, off + ql + rl, sc);
}

pub fn run(seed: u32, n: u32, rounds: u32) u32 {
    const m: usize = @max(n, 8);
    const b = k.alloc(L, m * 56 + 1792); const str = k.alloc(u8, m * 24 + 128);
    defer { k.free(str); k.free(b); }
    const pool = b[0 .. m * 24 + 256]; const dp = b[m * 24 + 256 .. m * 36 + 512];
    const sc = b[m * 36 + 512 .. m * 48 + 1536]; const pb = b[m * 48 + 1536 ..];
    var pw: [16]Big = undefined;
    pw[0] = Mut.init(pb[0..2], @as(u64, B18)).toConst();
    var po: usize = 2; var ml: usize = 0;
    while (ml < 15 and pw[ml].limbs.len <= m + 2) {
        const pv = pw[ml]; const nd = pv.limbs.len * 2 + 1;
        var dst = Mut.init(pb[po .. po + nd], 0);
        dst.mul(pv, pv, sc, null);
        ml += 1; pw[ml] = dst.toConst(); po += nd;
    }
    var d = seed; var total: u32 = 0;
    for (0..rounds) |_| {
        var off: usize = 0; var pos: usize = 0;
        const x = prod(&d, n, pool, &off, sc);
        var y = prod(&d, n, pool, &off, sc);
        y.addScalar(y.toConst(), 1);
        var res = Mut.init(pool[off .. off + x.len + y.len + 1], 0);
        res.mul(x.toConst(), y.toConst(), sc, null);
        dec(res.toConst(), pw[0 .. ml + 1], if (ml > 0) ml - 1 else 0, false, str, &pos, dp, 0, sc);
        total = k.fold(total, k.fnv(str[0..pos]));
    }
    return total;
}

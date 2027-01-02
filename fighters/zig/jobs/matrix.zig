const k = @import("kit.zig");
const P = @Vector(2, f64);

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    const nn: usize = n; const row = (nn + 7) & ~@as(usize, 7); const pad = (nn + 3) & ~@as(usize, 3); const rk = row / 2;
    const a = k.alloc(P, pad * rk); const b = k.alloc(P, pad * rk); const out = k.alloc(u32, pad * pad);
    defer { k.free(out); k.free(b); k.free(a); }
    const af: [*]f64 = @ptrCast(a.ptr); const bf: [*]f64 = @ptrCast(b.ptr);
    for (0..nn) |i| for (0..nn) |j| { af[i * row + j] = @floatFromInt((k.roll(&d) >> 8) % 1000); };
    for (0..nn) |i| for (0..nn) |j| { bf[j * row + i] = @floatFromInt((k.roll(&d) >> 8) % 1000); };
    var s: usize = 0;
    while (s < nn) : (s += 32) {
        const e = @min(s + 32, nn);
        var i: usize = 0;
        while (i < nn) : (i += 2) {
            const x = a[i * rk ..]; const y = a[(i + 1) * rk ..];
            var j = s;
            while (j < e) : (j += 4) {
                const p = b[j * rk ..];
                var sum: [8]P = @splat(@splat(0));
                for (0..rk) |q| {
                    const va = x[q]; const vb = y[q];
                    inline for (0..4) |m| { const vp = p[m * rk + q]; sum[m] = @mulAdd(P, va, vp, sum[m]); sum[m + 4] = @mulAdd(P, vb, vp, sum[m + 4]); }
                }
                const o = out[i * pad + j ..];
                inline for (0..4) |m| { o[m] = @intFromFloat(sum[m][0] + sum[m][1]); o[pad + m] = @intFromFloat(sum[m + 4][0] + sum[m + 4][1]); }
            }
        }
    }
    var total: u32 = 0;
    for (0..nn) |i| for (0..nn) |j| { total = k.fold(total, out[i * pad + j]); };
    return total;
}

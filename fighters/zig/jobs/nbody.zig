const k = @import("kit.zig");
const V = @Vector(3, f64);
const B = struct { p: V = @splat(0), v: V = @splat(0), m: f64 = 0 };

pub fn run(seed: u32, steps: u32) u32 {
    const sun: f64 = 39.47841760435743;
    var d = seed; var b: [5]B = @splat(.{}); b[0].m = sun;
    for (1..5) |i| {
        const r = @as(f64, @floatFromInt(3 * i)) + @as(f64, @floatFromInt(k.roll(&d) >> 24)) / 256.0;
        b[i] = .{ .p = .{ r, 0, r / 16.0 }, .v = .{ 0, @sqrt(sun / r), 0 }, .m = sun / @as(f64, @floatFromInt(1000 * i)) };
    }
    const dt: V = @splat(0.01);
    for (0..steps) |_| for (0..5) |i| {
        var v = b[i].v; const ap = b[i].p; const am: V = @splat(b[i].m);
        for (i + 1..5) |j| {
            const dp = ap - b[j].p; const r2 = @reduce(.Add, dp * dp); const f: V = @splat(-0.01 / (r2 * @sqrt(r2)));
            v = @mulAdd(V, dp, f * @as(V, @splat(b[j].m)), v);
            b[j].v = @mulAdd(V, dp, -f * am, b[j].v);
        }
        b[i].v = v; b[i].p = @mulAdd(V, v, dt, ap);
    };
    var e: f64 = 0;
    for (0..5) |i| {
        e += b[i].m * @reduce(.Add, b[i].v * b[i].v) * 0.5;
        for (i + 1..5) |j| { const dp = b[i].p - b[j].p; e -= b[i].m * b[j].m / @sqrt(@reduce(.Add, dp * dp)); }
    }
    return @intFromFloat(@abs(e) * 1e7 + 0.5);
}

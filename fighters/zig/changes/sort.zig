const k = @import("kit.zig");

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    const keys = k.alloc(u16, n); const out = k.alloc(u32, n);
    defer { k.free(out); k.free(keys); }
    var pos: [4097]u32 = @splat(0);
    for (0..n) |i| { keys[i] = @intCast(k.roll(&d) >> 20); pos[keys[i] + 1] += 1; }
    for (1..4097) |i| pos[i] += pos[i - 1];
    for (0..n) |j| { const i = n - 1 - j; const c = keys[i]; out[pos[c]] = k.u(i) ^ c; pos[c] += 1; }
    var total: u32 = 0; var i: usize = 0;
    while (i + 4 <= n) : (i += 4) total = total *% 923521 +% out[i] *% 29791 +% out[i + 1] *% 961 +% out[i + 2] *% 31 +% out[i + 3];
    while (i < n) : (i += 1) total = k.fold(total, out[i]);
    return total;
}

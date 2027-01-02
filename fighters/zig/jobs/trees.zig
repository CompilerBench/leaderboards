const k = @import("kit.zig");
fn plant(t: []u32, n: usize, s: u32) void { t[1] = s; for (1..n) |i| { const v = k.next(t[i]); t[i * 2] = v; t[i * 2 + 1] = v +% 1; } }
fn sum(t: []u32, n: usize) u32 { var i = n; while (i > 1) { i -= 1; t[i] +%= (t[i * 2] *% 31) ^ t[i * 2 + 1]; } return t[1]; }

pub fn run(seed: u32, depth: u32, rounds: u32) u32 {
    const n = @as(usize, 1) << @intCast(depth);
    const kept = k.alloc(u32, n * 2); const work = k.alloc(u32, n * 2);
    defer { k.free(work); k.free(kept); }
    plant(kept, n, seed);
    var total: u32 = 0;
    for (0..rounds) |r| { plant(work, n, seed +% k.u(r)); total = total *% 33 +% sum(work, n); }
    return total ^ sum(kept, n);
}

pub fn run(seed: u32, steps: u32) u32 {
    var x = seed;
    for (0..steps) |i| {
        x = (x ^ (x >> 13)) *% 1597334677;
        x = (x ^ (x >> 15)) +% (@as(u32, @intCast(i)) ^ 2654435761);
    }
    return x;
}

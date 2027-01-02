const kit = @import("kit.zig");

pub fn run(seed: u32, n: u32) u32 {
    const crossed = kit.alloc(bool, n + seed % 1000 + 1);
    defer kit.free(crossed);
    var total: u32 = 0;
    for (2..crossed.len) |i| {
        if (crossed[i]) continue;
        total = total *% 31 +% @as(u32, @intCast(i));
        var k = i * i;
        while (k <= crossed.len) : (k += i) crossed[k] = true;
    }
    return total;
}

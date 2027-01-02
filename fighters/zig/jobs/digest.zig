const std = @import("std");
const kit = @import("kit.zig");
const Sha256 = std.crypto.hash.sha2.Sha256;

pub fn run(seed: u32, n: u32, rounds: u32) u32 {
    var d = seed;
    const data = kit.alloc(u8, n);
    defer kit.free(data);
    for (data) |*b| b.* = @intCast(kit.roll(&d) >> 24);
    var hash: [32]u8 = undefined;
    Sha256.hash(data, &hash, .{});
    for (0..rounds) |_| Sha256.hash(&hash, &hash, .{});
    return std.mem.readInt(u32, hash[0..4], .big);
}

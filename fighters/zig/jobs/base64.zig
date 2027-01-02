const std = @import("std");
const kit = @import("kit.zig");
const base64 = std.base64.standard;

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    const data = kit.alloc(u8, n);
    defer kit.free(data);
    for (data) |*b| b.* = @intCast(kit.roll(&d) >> 24);
    const text = kit.alloc(u8, base64.Encoder.calcSize(n));
    defer kit.free(text);
    _ = base64.Encoder.encode(text, data);
    const back = kit.alloc(u8, base64.Decoder.calcSizeForSlice(text) catch unreachable);
    defer kit.free(back);
    base64.Decoder.decode(back, text) catch unreachable;
    return if (std.mem.eql(u8, back, data)) kit.fnv(text) else 0;
}

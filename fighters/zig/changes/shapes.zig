const k = @import("kit.zig");
const S = struct { v: u32, t: u32 };

inline fn hit(s: *S, x: u32) u32 {
    const v = s.v; const t = s.t;
    if (t == 4) { s.v = (v +% x) ^ (v >> 7); return s.v >> 1; }
    const a = v +% x; const vx = v ^ x;
    const b = (vx << 5) -% vx; const c = ((v << 5) | (v >> 27)) +% x; const d = v +% 1;
    s.v = if (t & 2 != 0) (if (t & 1 != 0) d else c) else (if (t & 1 != 0) b else a);
    return if (t & 2 != 0) (if (t & 1 != 0) d *% x else c) else (if (t & 1 != 0) b >> 5 else a >> 3);
}

pub fn run(seed: u32, steps: u32) u32 {
    var x = seed; var all: [1024]S = undefined;
    for (&all) |*s| { x = k.next(x); s.* = .{ .v = x, .t = x % 5 }; }
    for (0..steps) |_| x = k.next(x) ^ hit(&all[x >> 12 & 1023], x);
    for (&all) |*s| x = x *% 33 +% hit(s, 1);
    return x;
}

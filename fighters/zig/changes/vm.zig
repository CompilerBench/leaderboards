const std = @import("std");
const k = @import("kit.zig");

const prog =
    "get 0 push 1664525 mul push 1013904223 add set 0 " ++
    "get 0 push 13 shr push 255 and set 2 " ++
    "get 2 load get 0 xor push 5 rot get 2 store " ++
    "get 1 get 2 load add set 1 " ++
    "get 3 push 4294967295 add set 3 " ++
    "get 3 jump 0 halt";

const Op = enum(u8) { push, get, set, load, store, add, mul, xor, @"and", shr, rot, jump, halt };
const Step = struct { op: Op, arg: u32 = 0 };

pub fn run(seed: u32, loops: u32) u32 {
    var c: [64]Step = undefined;
    var nc: usize = 0;
    var it = std.mem.tokenizeAny(u8, prog, " \n");
    while (it.next()) |tok| {
        const op = std.meta.stringToEnum(Op, tok) orelse unreachable;
        const arg = if (op == .push or op == .get or op == .set or op == .jump) k.num(it.next().?) else 0;
        c[nc] = .{ .op = op, .arg = arg };
        nc += 1;
    }
    var r = [4]u32{ seed, 0, 0, loops };
    var m: [256]u32 = @splat(0);
    var s: [64]u32 = @splat(0);
    var p: usize = 0;
    var t: u32 = 0;
    var i: usize = 0;
    exec: switch (c[i].op) {
        .push => { p += 1; s[p] = t; t = c[i].arg; i += 1; continue :exec c[i].op; },
        .get => { p += 1; s[p] = t; t = r[c[i].arg]; i += 1; continue :exec c[i].op; },
        .set => { r[c[i].arg] = t; t = s[p]; p -= 1; i += 1; continue :exec c[i].op; },
        .load => { t = m[t]; i += 1; continue :exec c[i].op; },
        .store => { m[t] = s[p]; t = s[p - 1]; p -= 2; i += 1; continue :exec c[i].op; },
        .add => { t +%= s[p]; p -= 1; i += 1; continue :exec c[i].op; },
        .mul => { t *%= s[p]; p -= 1; i += 1; continue :exec c[i].op; },
        .xor => { t ^= s[p]; p -= 1; i += 1; continue :exec c[i].op; },
        .@"and" => { t &= s[p]; p -= 1; i += 1; continue :exec c[i].op; },
        .shr => { t = s[p] >> @intCast(t); p -= 1; i += 1; continue :exec c[i].op; },
        .rot => { t = std.math.rotl(u32, s[p], t); p -= 1; i += 1; continue :exec c[i].op; },
        .jump => { const q = t; t = s[p]; p -= 1; i = if (q != 0) c[i].arg else i + 1; continue :exec c[i].op; },
        .halt => return r[1],
    }
}

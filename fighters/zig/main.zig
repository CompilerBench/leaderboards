const std = @import("std");
const lx = std.os.linux;
pub const std_options: std.Options = .{ .enable_segfault_handler = false, .signal_stack_size = null };
pub const std_options_debug_threaded_io: ?*std.Io.Threaded = null;
pub const std_options_debug_io: std.Io = .failing;

pub fn serve(comptime call: fn ([]const u8, [3]u32) u32) void {
    var b: [4096]u8 = undefined;
    var n: usize = 0; var p: usize = 0;
    while (true) {
        var e = p;
        while (e < n and b[e] != '\n') e += 1;
        if (e == n) {
            if (p > 0 and n > p) @memmove(b[0 .. n - p], b[p..n]);
            n -= p; p = 0;
            const r = lx.read(0, b[n..].ptr, b.len - n);
            if (@as(isize, @bitCast(r)) <= 0) break;
            n += r; continue;
        }
        const s = b[p..e]; p = e + 1;
        if (s.len == 0) continue;
        var it = std.mem.splitScalar(u8, s, ' ');
        const name = it.first();
        var a = [3]u32{ 0, 0, 0 }; var i: usize = 0;
        while (it.next()) |t| : (i += 1) for (t) |c| { a[i] = a[i] * 10 + (c - '0'); };
        const res = call(name, a);
        var o: [9]u8 = undefined;
        for (0..8) |j| o[j] = "0123456789abcdef"[res >> @intCast(28 - j * 4) & 15];
        o[8] = '\n';
        _ = lx.write(1, &o, 9);
    }
}

fn run(name: []const u8, a: [3]u32) u32 {
    const J = .{
        .base64 = @import("jobs/base64.zig"), .bigint = @import("jobs/bigint.zig"),
        .csv = @import("jobs/csv.zig"), .dates = @import("jobs/dates.zig"),
        .digest = @import("jobs/digest.zig"), .files = @import("jobs/files.zig"),
        .json = @import("jobs/json.zig"), .life = @import("jobs/life.zig"),
        .lru = @import("jobs/lru.zig"), .markdown = @import("jobs/markdown.zig"),
        .matrix = @import("jobs/matrix.zig"), .mix = @import("jobs/mix.zig"),
        .nbody = @import("jobs/nbody.zig"), .parse = @import("jobs/parse.zig"),
        .regex = @import("jobs/regex.zig"), .route = @import("jobs/route.zig"),
        .shapes = @import("jobs/shapes.zig"), .sieve = @import("jobs/sieve.zig"),
        .snapshots = @import("jobs/snapshots.zig"), .sort = @import("jobs/sort.zig"),
        .squeeze = @import("jobs/squeeze.zig"), .trees = @import("jobs/trees.zig"),
        .vm = @import("jobs/vm.zig"), .words = @import("jobs/words.zig"),
    };
    inline for (comptime std.meta.fieldNames(@TypeOf(J))) |fld| if (std.mem.eql(u8, name, fld)) {
        const f = @field(J, fld).run;
        return if (@typeInfo(@TypeOf(f)).@"fn".param_types.len == 2) f(a[0], a[1]) else f(a[0], a[1], a[2]);
    };
    lx.exit_group(1);
}

pub fn main() void { serve(run); }

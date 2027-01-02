const std = @import("std");
const j = @import("j");
pub const panic = @import("panic.zig").panic;
pub const std_options: std.Options = .{ .enable_segfault_handler = false, .signal_stack_size = null };
pub const std_options_debug_threaded_io: ?*std.Io.Threaded = null;
pub const std_options_debug_io: std.Io = .failing;
export fn run_json(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_json() bool {
    return j.run(1, 20) == 0xf791ede3 and j.run(9, 20) == 0x3b2fa895 and j.run(2026, 20) == 0x23ed4cba;
}

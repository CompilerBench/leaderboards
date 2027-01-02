const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_squeeze(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_squeeze() bool {
    return j.run(1, 200) == 0x49bb9b88 and j.run(9, 200) == 0x5bc7375a and j.run(2026, 200) == 0x42df79ba;
}

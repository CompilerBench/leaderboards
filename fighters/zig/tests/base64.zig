const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_base64(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_base64() bool {
    return j.run(1, 100) == 0x591991d7 and j.run(9, 100) == 0xf282c169 and j.run(2026, 100) == 0x0cf7e580;
}

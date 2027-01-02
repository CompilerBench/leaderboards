const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_matrix(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_matrix() bool {
    return j.run(1, 8) == 0x1937b450 and j.run(9, 8) == 0x3716b440 and j.run(2026, 8) == 0x26c7cb53;
}

const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_life(a: u32, b: u32, c: u32) u32 { return j.run(a, b, c); }
export fn tst_life() bool {
    return j.run(1, 16, 4) == 0x63ecb126 and j.run(9, 16, 4) == 0x0d6b5feb and j.run(2026, 16, 4) == 0xcf00c721;
}

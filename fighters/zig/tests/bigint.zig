const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_bigint(a: u32, b: u32, c: u32) u32 { return j.run(a, b, c); }
export fn tst_bigint() bool {
    return j.run(1, 5, 2) == 0xb8b10f3d and j.run(9, 5, 2) == 0x0821646c and j.run(2026, 5, 2) == 0x9079bbb2;
}

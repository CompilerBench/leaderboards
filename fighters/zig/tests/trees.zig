const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_trees(a: u32, b: u32, c: u32) u32 { return j.run(a, b, c); }
export fn tst_trees() bool {
    return j.run(1, 4, 2) == 0x1675ebf7 and j.run(9, 4, 2) == 0x176ad8af and j.run(2026, 4, 2) == 0xa72148fc;
}

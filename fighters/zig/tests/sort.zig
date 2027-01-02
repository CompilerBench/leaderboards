const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_sort(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_sort() bool {
    return j.run(1, 100) == 0x4469fb69 and j.run(9, 100) == 0xf1ab87d8 and j.run(2026, 100) == 0xd0eca2f6;
}

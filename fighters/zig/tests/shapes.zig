const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_shapes(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_shapes() bool {
    return j.run(1, 2000) == 0xe1c9c808 and j.run(9, 2000) == 0xf7de4a34 and j.run(2026, 2000) == 0x76c67dff;
}

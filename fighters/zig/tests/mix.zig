const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_mix(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_mix() bool {
    return j.run(1, 50) == 0x18d7f22c and j.run(9, 50) == 0xa3033a3c and j.run(2026, 50) == 0x8ba33c0d;
}

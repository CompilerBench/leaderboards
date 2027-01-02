const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_nbody(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
fn near(a: u32, b: u32) bool {
    return @max(a, b) - @min(a, b) <= 1;
}
export fn tst_nbody() bool {
    return near(j.run(1, 10), 0x00347cb1) and near(j.run(9, 10), 0x0034cda5) and near(j.run(2026, 10), 0x0037d10c);
}

const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_snapshots(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_snapshots() bool {
    return j.run(1, 50) == 0xe171b969 and j.run(9, 50) == 0x099ec980 and j.run(2026, 50) == 0x1c7081bd;
}

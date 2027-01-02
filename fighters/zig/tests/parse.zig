const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_parse(a: u32, b: u32, c: u32) u32 { return j.run(a, b, c); }
export fn tst_parse() bool {
    return j.run(1, 50, 2) == 0x918887bd and j.run(9, 50, 2) == 0x2f8d9551 and j.run(2026, 50, 2) == 0x8cbe556f;
}

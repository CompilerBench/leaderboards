const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_csv(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_csv() bool {
    return j.run(1, 20) == 0x1ab336bb and j.run(9, 20) == 0x0bbafe57 and j.run(2026, 20) == 0x17b9509d;
}

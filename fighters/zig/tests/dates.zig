const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_dates(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_dates() bool {
    return j.run(1, 20) == 0xcf77366d and j.run(9, 20) == 0x10e41e19 and j.run(2026, 20) == 0x02a64521;
}

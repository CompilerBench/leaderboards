const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_regex(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_regex() bool {
    return j.run(1, 50) == 0x87205c18 and j.run(9, 50) == 0x6b5d1a4e and j.run(2026, 50) == 0x09eb6b7f;
}

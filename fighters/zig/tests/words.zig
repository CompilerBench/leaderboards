const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_words(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_words() bool {
    return j.run(1, 100) == 0x2cf3dbba and j.run(9, 100) == 0xb3284208 and j.run(2026, 100) == 0xd96834a6;
}

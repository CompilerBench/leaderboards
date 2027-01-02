const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_digest(a: u32, b: u32, c: u32) u32 { return j.run(a, b, c); }
export fn tst_digest() bool {
    return j.run(1, 100, 3) == 0x096af1d8 and j.run(9, 100, 3) == 0x26031f4c and j.run(2026, 100, 3) == 0xe3742221;
}

const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_sieve(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_sieve() bool {
    return j.run(1, 1000) == 0x0e64703d and j.run(9, 1000) == 0xbe299b54 and j.run(2026, 1000) == 0x6be20e43;
}

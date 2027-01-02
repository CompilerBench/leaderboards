const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_lru(a: u32, b: u32, c: u32) u32 { return j.run(a, b, c); }
export fn tst_lru() bool {
    return j.run(1, 10, 200) == 0xf352ff62 and j.run(9, 10, 200) == 0x8b90ff8e and j.run(2026, 10, 200) == 0x72c6d165;
}

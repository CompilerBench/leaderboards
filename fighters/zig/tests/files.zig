const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_files(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_files() bool {
    return j.run(1, 20) == 0x8540c784 and j.run(9, 20) == 0x49280aa7 and j.run(2026, 20) == 0xf8275eee;
}

const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_markdown(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_markdown() bool {
    return j.run(1, 40) == 0xadd0e289 and j.run(9, 40) == 0xcea4829b and j.run(2026, 40) == 0x2030048c;
}

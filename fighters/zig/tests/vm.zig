const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_vm(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_vm() bool {
    return j.run(1, 50) == 0xdda98940 and j.run(9, 50) == 0x7d1037e7 and j.run(2026, 50) == 0x65ab6881;
}

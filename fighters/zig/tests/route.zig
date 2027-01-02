const j = @import("j");
pub const panic = @import("panic.zig").panic;
export fn run_route(a: u32, b: u32, _: u32) u32 { return j.run(a, b); }
export fn tst_route() bool {
    return j.run(1, 50) == 0x0121baa8 and j.run(9, 50) == 0x40d3c8e8 and j.run(2026, 50) == 0x5f766293;
}

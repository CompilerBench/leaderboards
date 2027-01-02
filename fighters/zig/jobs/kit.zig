const lx = @import("std").os.linux;
const dbg = @import("builtin").mode == .debug;
extern var arena_live: usize;

pub fn u(x: anytype) u32 { return @intCast(x); }
pub fn next(x: u32) u32 { return x *% 1664525 +% 1013904223; }
pub fn roll(d: *u32) u32 { d.* = next(d.*); return d.*; }
pub fn fold(h: u32, v: u32) u32 { return h *% 31 +% v; }
pub fn fnv(s: []const u8) u32 { var h: u32 = 2166136261; for (s) |c| h = (h ^ c) *% 16777619; return h; }
pub fn num(s: []const u8) u32 { var v: u32 = 0; for (s) |c| v = v * 10 + (c - '0'); return v; }

pub fn take(w: []u64) struct { i: usize, v: u64 } {
    var b: usize = w.len;
    for (w, 0..) |v, i| if (v != 0 and (b == w.len or v < w[b])) { b = i; };
    if (b == w.len) return .{ .i = 0, .v = 0 };
    defer w[b] = 0;
    return .{ .i = b, .v = w[b] };
}

pub fn word(d: *u32, o: [*]u8) usize {
    const n: usize = 3 + (roll(d) >> 30);
    for (0..n) |i| o[i] = 'a' + @as(u8, @intCast(roll(d) >> 24 & 15));
    return n;
}

pub fn alloc(comptime T: type, n: usize) []T {
    if (n == 0) return &.{};
    const r = lx.mmap(null, n * @sizeOf(T), .{ .READ = true, .WRITE = true }, .{ .TYPE = .PRIVATE, .ANONYMOUS = true }, -1, 0);
    if (@as(isize, @bitCast(r)) < 0) @trap();
    if (comptime dbg) arena_live += 1;
    return @as([*]T, @ptrFromInt(r))[0..n];
}

pub fn free(s: anytype) void {
    if (s.len == 0) return;
    _ = lx.munmap(@ptrCast(s.ptr), s.len * @sizeOf(@typeInfo(@TypeOf(s)).pointer.child));
    if (comptime dbg) arena_live -= 1;
}

pub fn grow(comptime T: type, old: []T, n: usize) []T {
    const p = alloc(T, n); @memcpy(p[0..old.len], old); free(old); return p;
}

pub const Buf = struct {
    p: []u8, n: usize = 0,
    pub fn init(cap: usize) Buf { return .{ .p = alloc(u8, cap) }; }
    pub fn deinit(b: *Buf) void { free(b.p); }
    pub fn need(b: *Buf, a: usize) void { if (b.n + a >= b.p.len) b.p = grow(u8, b.p, @max(b.p.len * 2, b.n + a + 64)); }
    pub fn put(b: *Buf, c: u8) void { b.need(1); b.p[b.n] = c; b.n += 1; }
    pub fn cat(b: *Buf, s: []const u8) void { b.need(s.len); @memcpy(b.p[b.n .. b.n + s.len], s); b.n += s.len; }
    pub fn say(b: *Buf, d: *u32) void { b.need(8); b.n += word(d, b.p.ptr + b.n); }
    pub fn dec(b: *Buf, v0: u32) void {
        var v = v0; var t: [10]u8 = undefined; var i: usize = 0;
        while (true) { t[i] = '0' + @as(u8, @intCast(v % 10)); i += 1; v /= 10; if (v == 0) break; }
        while (i > 0) { i -= 1; b.put(t[i]); }
    }
};

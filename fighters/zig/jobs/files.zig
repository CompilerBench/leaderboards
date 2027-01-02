const lx = @import("std").os.linux;
const k = @import("kit.zig");

pub fn run(seed: u32, n: u32) u32 {
    var d = seed;
    var o = k.Buf.init(@as(usize, n) * 8 + 16);
    defer o.deinit();
    for (0..n) |_| { o.say(&d); o.put('\n'); }
    const w: i32 = @intCast(lx.openat(lx.AT.FDCWD, "chore.txt", .{ .ACCMODE = .WRONLY, .CREAT = true, .TRUNC = true }, 0o644));
    var p: usize = 0;
    while (p < o.n) p += lx.write(w, o.p.ptr + p, o.n - p);
    _ = lx.close(w);
    const r: i32 = @intCast(lx.openat(lx.AT.FDCWD, "chore.txt", .{ .ACCMODE = .RDONLY }, 0));
    var len: usize = 0;
    while (len < o.p.len) {
        const g = lx.read(r, o.p.ptr + len, o.p.len - len);
        if (@as(isize, @bitCast(g)) <= 0) break;
        len += g;
    }
    _ = lx.close(r);
    _ = lx.unlinkat(lx.AT.FDCWD, "chore.txt", 0);
    var total: u32 = 0;
    var it = @import("std").mem.tokenizeScalar(u8, o.p[0..len], '\n');
    while (it.next()) |line| total = k.fold(total, k.fnv(line));
    return total;
}

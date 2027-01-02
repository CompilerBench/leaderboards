const k = @import("kit.zig");
const F = struct { s: u32 = 0, g: u32 = 0, p: u32 = 0, o: u8 = '+' };

fn value(s: []const u8, x: u32) u32 {
    var st: [9]F = undefined; var c: F = .{}; var dep: usize = 0; var i: usize = 0;
    while (true) {
        var v = x;
        while (s[i] == ' ') i += 1;
        var ch = s[i]; i += 1;
        if (ch == '(') { st[dep] = c; dep += 1; c = .{}; continue; }
        if (ch >= '0' and ch <= '9') { v = ch - '0'; while (s[i] >= '0' and s[i] <= '9') : (i += 1) v = v *% 10 +% (s[i] - '0'); }
        while (true) {
            if (c.o == '*') c.p *%= v else if (c.o == '/') { if (v == 0) return 57005; c.p /= v; } else { c.s +%= c.g *% c.p; c.g = @as(u32, 44) -% c.o; c.p = v; }
            while (s[i] == ' ') i += 1;
            ch = s[i]; i += 1;
            if (ch == ')' or ch == 0) {
                v = c.s +% c.g *% c.p;
                if (ch == 0) return v;
                dep -= 1; c = st[dep]; continue;
            }
            c.o = ch; break;
        }
    }
}

pub fn run(seed: u32, terms: u32, rounds: u32) u32 {
    const ops = [4][]const u8{ " + ", " - ", " * ", " / " };
    var o = k.Buf.init(@as(usize, terms) * 11 + 16); defer o.deinit();
    var d = seed; var open: u32 = 0;
    for (0..terms) |i| {
        if (i > 0) o.cat(ops[k.roll(&d) >> 28 & 3]);
        if (k.roll(&d) >> 30 == 0 and open < 8) { o.put('('); open += 1; }
        const v = k.roll(&d);
        if (v >> 28 != 0) o.dec(v >> 8 & 65535) else o.put('x');
        if (k.roll(&d) >> 30 == 0 and open > 0) { o.put(')'); open -= 1; }
    }
    while (open > 0) : (open -= 1) o.put(')');
    o.put(0);
    var total: u32 = 0;
    for (0..rounds) |r| total = total *% 33 +% value(o.p[0..o.n], seed +% k.u(r));
    return total;
}

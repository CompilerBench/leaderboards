const std = @import("std");
const k = @import("kit.zig");

fn phrase(o: *k.Buf, d: *u32) void {
    var m = 3 + (k.roll(d) >> 29);
    while (m > 0) : ({ m -= 1; o.put(' '); }) {
        const r = k.roll(d) >> 28;
        if (r < 2) { const s: []const u8 = if (r != 0) "`" else "**"; o.cat(s); o.say(d); o.cat(s); } else if (r < 4) o.put(if (r == 2) '<' else '&') else o.say(d);
    }
}

fn tag(o: *k.Buf, p: []const u8, t: []const u8) void { o.cat(p); o.cat(t); o.put('>'); }

fn elem(o: *k.Buf, t: []const u8, s: []const u8) void {
    var a: usize = 0;
    var e = s.len;
    while (a < e and s[a] == ' ') a += 1;
    while (e > a and s[e - 1] == ' ') e -= 1;
    tag(o, "<", t);
    var b = false;
    var c = false;
    while (a < e) : (a += 1) {
        if (s[a] == '*' and a + 1 < e and s[a + 1] == '*') { b = !b; o.cat(if (b) "<b>" else "</b>"); a += 1; } else if (s[a] == '`') { c = !c; o.cat(if (c) "<code>" else "</code>"); } else if (s[a] == '<') o.cat("&lt;") else if (s[a] == '&') o.cat("&amp;") else o.put(s[a]);
    }
    tag(o, "</", t);
}

pub fn run(seed: u32, blocks: u32) u32 {
    var d = seed;
    var doc = k.Buf.init(@as(usize, blocks) * 80 + 16);
    defer doc.deinit();
    for (0..blocks) |_| {
        switch (k.roll(&d) >> 29) {
            0 => { doc.cat("###"[0 .. 1 + (k.roll(&d) >> 30) % 3]); doc.put(' '); },
            1...3 => doc.cat("- "),
            4 => { doc.put('\n'); continue; },
            5 => { for (0..2 + (k.roll(&d) >> 31)) |_| { doc.cat("| "); phrase(&doc, &d); } doc.cat("|\n"); continue; },
            else => {},
        }
        phrase(&doc, &d);
        doc.put('\n');
    }
    doc.put('\n');
    var o = k.Buf.init(doc.n * 2 + 64);
    defer o.deinit();
    var inside: []const u8 = "";
    var lines = std.mem.splitScalar(u8, doc.p[0..doc.n], '\n');
    while (lines.next()) |l| {
        const around: []const u8 = if (l.len == 0) "" else switch (l[0]) { '-' => "ul", '|' => "table", else => "" };
        if (!std.mem.eql(u8, around, inside)) {
            if (inside.len > 0) { tag(&o, "</", inside); o.put('\n'); }
            if (around.len > 0) { tag(&o, "<", around); o.put('\n'); }
            inside = around;
        }
        if (l.len == 0) continue;
        switch (l[0]) {
            '-' => elem(&o, "li", l[2..]),
            '|' => { o.cat("<tr>"); var it = std.mem.tokenizeScalar(u8, l, '|'); while (it.next()) |c| elem(&o, "td", c); o.cat("</tr>"); },
            '#' => { var n: usize = 0; while (n < l.len and l[n] == '#') n += 1; elem(&o, &.{ 'h', '0' + @as(u8, @intCast(n)) }, l[n + 1 ..]); },
            else => elem(&o, "p", l),
        }
        o.put('\n');
    }
    return k.fnv(o.p[0..o.n]);
}

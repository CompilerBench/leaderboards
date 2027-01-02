const k = @import("kit.zig");
const Place = struct { key: u32, val: u32, prev: u32, link: u32, t: u32 = 0 };

pub fn run(seed: u32, room: u32, steps: u32) u32 {
    if (room == 0) return 0;
    var d = seed; const cnt = room + 1; const keys = room * 2;
    const p = k.alloc(Place, cnt); const at = k.alloc(u32, keys + 1);
    defer { k.free(at); k.free(p); }
    for (0..cnt) |i| p[i] = .{ .key = keys, .val = 0, .prev = (k.u(i) + room) % cnt, .link = (k.u(i) + 1) % cnt };
    var total: u32 = 0; var s: u32 = 0;
    while (s < steps) : (s += 1) {
        const x = k.roll(&d); const key = (x >> 8) % keys; var i = at[key]; var val = p[i].val;
        if (i == 0 or s - p[i].t >= room) { val = 1; i = if (i != 0) i else p[0].link; at[p[i].key] = 0; at[key] = i; p[i].key = key; p[i].val = x; p[i].t = s; }
        const e = &p[i];
        p[e.prev].link = e.link; p[e.link].prev = e.prev;
        e.prev = p[0].prev; e.link = 0; p[e.prev].link = i; p[0].prev = i;
        total = k.fold(total, val);
    }
    return total;
}

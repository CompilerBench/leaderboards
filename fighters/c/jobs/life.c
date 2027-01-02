#include "kit.h"

typedef byte u8x16 __attribute__((vector_size(16), aligned(1)));
#define V(p) (*(const u8x16 *)(p))
#define H(p) (V((p) - 1) + V(p) + V((p) + 1))

num life(num d, num width, num rounds) {
    size_t sz = width, st = (sz + 17) & ~(size_t)15;
    num total = 0;
    byte *g = zeros((sz + 2) * st + 16, 1), *nxt = zeros((sz + 2) * st + 16, 1), *h = need(3 * st + 16);
    for (size_t y = 1; y <= sz; y++) {
        byte *row = g + y * st + 1;
        size_t x = 0;
        if (sz >= 4) {
            u32x4 v = lcg4(&d);
            for (; x + 4 <= sz; x += 4, d = v[3], v = adv4(v))
                row[x] = v[0] >> 30 == 0, row[x + 1] = v[1] >> 30 == 0, row[x + 2] = v[2] >> 30 == 0, row[x + 3] = v[3] >> 30 == 0;
        }
        for (; x < sz; x++) row[x] = roll(&d) >> 30 == 0;
    }
    u8x16 three, one;
    memset(&three, 3, 16), memset(&one, 1, 16);
    while (rounds--) {
        for (size_t y = 1; y <= sz; y++) g[y * st] = g[y * st + sz], g[y * st + sz + 1] = g[y * st + 1];
        memcpy(g, g + sz * st, sz + 2), memcpy(g + (sz + 1) * st, g + st, sz + 2);
        byte *ha = h, *hr = h + st, *hb = h + 2 * st;
        for (size_t x = 0; x < sz; x += 16) *(u8x16 *)(ha + x) = H(g + 1 + x), *(u8x16 *)(hr + x) = H(g + st + 1 + x);
        for (size_t y = 1; y <= sz; y++) {
            const byte *r = g + y * st + 1, *b = g + (y + 1) * st + 1;
            byte *o = nxt + y * st + 1;
            for (size_t x = 0; x < sz; x += 16) {
                u8x16 vb = H(b + x), c = V(r + x), s = V(ha + x) + V(hr + x) + vb - c;
                *(u8x16 *)(hb + x) = vb, *(u8x16 *)(o + x) = (u8x16)(((s | c) == three) & one);
            }
            byte *t = ha; ha = hr, hr = hb, hb = t;
        }
        byte *sw = g; g = nxt, nxt = sw;
    }
    for (size_t y = 1; y <= sz; y++)
        for (size_t x = 1; x <= sz; x++) total = fold(total, g[y * st + x]);
    drop(h), drop(g), drop(nxt);
    return total;
}
#undef V
#undef H

#include "kit.h"

typedef byte Vec __attribute__((vector_size(16), aligned(1)));
#define V(p) (*(const Vec *)(p))
#define H(p) (V((p) - 1) + V(p) + V((p) + 1))

num life(num d, num width, num rounds) {
    ulong sz = width, st = (sz + 17) & ~(ulong)15;
    num total = 0;
    byte *g = zeros((sz + 2) * st + 16, 1), *alt = zeros((sz + 2) * st + 16, 1);
    for (ulong y = 1; y <= sz; y++)
        for (ulong x = 1; x <= sz; x++) g[y * st + x] = !(roll(&d) >> 30);
    Vec z = {0}, three = z + 3, one = z + 1;
    while (rounds--) {
        for (ulong y = 1; y <= sz; y++) g[y * st] = g[y * st + sz], g[y * st + sz + 1] = g[y * st + 1];
        memcpy(g, g + sz * st, sz + 2), memcpy(g + (sz + 1) * st, g + st, sz + 2);
        for (ulong x = 0; x < sz; x += 16) {
            const byte *p = g + 1 + x;
            byte *o = alt + st + 1 + x;
            Vec a = H(p), r = H(p + st);
            for (ulong y = 1; y <= sz; y++, p += st, o += st) {
                Vec b = H(p + 2 * st), c = V(p + st);
                *(Vec *)o = (Vec)((((a + r + b - c) | c) == three) & one);
                a = r, r = b;
            }
        }
        byte *t = g; g = alt, alt = t;
    }
    for (ulong y = 1; y <= sz; y++)
        for (ulong x = 1; x <= sz; x++) total = fold(total, g[y * st + x]);
    return drop(g), drop(alt), total;
}
#undef V
#undef H

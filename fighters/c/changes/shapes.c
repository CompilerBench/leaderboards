#include "kit.h"

static inline num hit(ulong *slot, num x) {
    ulong e = *slot;
    num v = (num)e, k = (num)(e >> 32), vx = v ^ x;
    num a = (v + x) & -(num)(k == 0);
    num b = ((vx << 5) - vx) & -(num)(k == 1);
    num c = ((v << 5 | v >> 27) + x) & -(num)(k == 2);
    num m3 = -(num)(k == 3), d = (v + 1) & m3;
    num f = ((v + x) ^ (v >> 7)) & -(num)(k == 4);
    *slot = (ulong)((a | b) | (c | d | f)) | (ulong)k << 32;
    return (a >> 3 | b >> 5) | (c | ((v + 1) * x & m3) | f >> 1);
}

num shapes(num x, num steps, num u) {
    (void)u;
    ulong all[1024];
    for (int i = 0; i < 1024; i++) x = next(x), all[i] = x | (ulong)(x % 5) << 32;
    while (steps--) x = next(x) ^ hit(&all[x >> 12 & 1023], x);
    for (int i = 0; i < 1024; i++) x = x * 33 + hit(&all[i], 1);
    return x;
}

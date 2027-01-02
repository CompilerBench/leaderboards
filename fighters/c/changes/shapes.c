#include "kit.h"

typedef struct { num v, k; } Shape;

static inline num hit(Shape *s, num x) {
    num v = s->v, k = s->k, vx = v ^ x;
    if (k == 4) return (s->v = (v + x) ^ (v >> 7)) >> 1;
    num a = v + x, b = (vx << 5) - vx, c = (v << 5 | v >> 27) + x, d = v + 1;
    s->v = k & 2 ? (k & 1 ? d : c) : (k & 1 ? b : a);
    return k & 2 ? (k & 1 ? d * x : c) : (k & 1 ? b >> 5 : a >> 3);
}

num shapes(num x, num steps, num) {
    Shape all[1024];
    for (int i = 0; i < 1024; i++) x = next(x), all[i] = (Shape){x, x % 5};
    while (steps--) x = next(x) ^ hit(&all[x >> 12 & 1023], x);
    for (int i = 0; i < 1024; i++) x = x * 33 + hit(&all[i], 1);
    return x;
}

#include "kit.h"

static void mark(num *cr, num p, num i, num last, int pre) {
    num gap = ((i & 1) ? 2 * p + 1 : 4 * p + 1) / 3, step = 2 * p, j = p * p / 3;
    if (pre) {
        j %= step;
        if (j + gap >= step) { num k = j + gap - step; if (k <= last) cr[k >> 5] |= 1u << (k & 31); }
    }
    if (last >= gap)
        for (num lim = last - gap; j <= lim; j += step)
            cr[j >> 5] |= 1u << (j & 31), cr[(j + gap) >> 5] |= 1u << ((j + gap) & 31);
    if (j <= last) cr[j >> 5] |= 1u << (j & 31);
}

num sieve(num seed, num n, num u) {
    (void)u;
    num top = n + seed % 1000;
    if (top < 3) return top == 2 ? 2 : 0;
    num total = fold(2, 3), pairs = (top - 1) / 6;
    num last = 2 * pairs + (top - 6 * pairs >= 5), words = (last >> 5) + 1;
    num *cr = zeros(words, 4), fill = words < 385 ? words : 385, flast = fill * 32 - 1;
    mark(cr, 5, 1, flast, 1), mark(cr, 7, 2, flast, 1), mark(cr, 11, 3, flast, 1);
    for (num w = fill; w < words; w++) cr[w] = cr[w - fill];
    cr[0] = (cr[0] & ~15u) | 1;
    for (num i = 4; i <= last; i++) {
        num p = 3 * i + 1 + (i & 1);
        if (p > 65535 || p * p > top) break;
        if (!(cr[i >> 5] & (1u << (i & 31)))) mark(cr, p, i, last, 0);
    }
    if ((last & 31) < 31) cr[words - 1] |= ~0u << ((last & 31) + 1);
    for (num k = 0; k < words; k++)
        for (num b = ~cr[k]; b; b &= b - 1) { num i = (k << 5) + (num)__builtin_ctz(b); total = fold(total, 3 * i + 1 + (i & 1)); }
    drop(cr);
    return total;
}

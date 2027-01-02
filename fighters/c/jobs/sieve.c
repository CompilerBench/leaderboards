#include "kit.h"

#define SET(k) (cr[(k) >> 5] |= 1u << ((k) & 31))

num sieve(num seed, num n, num) {
    num top = n + seed % 1000;
    if (top < 3) return top == 2 ? 2 : 0;
    num total = fold(2, 3), pairs = (top - 1) / 6;
    num last = 2 * pairs + (top - 6 * pairs >= 5), words = (last >> 5) + 1;
    num *cr = zeros(words, 4), fill = words < 385 ? words : 385;
    for (num i = 1; i < fill * 32; i++) {
        num p = 3 * i + 1 + (i & 1);
        if (!(p % 5) || !(p % 7) || !(p % 11)) SET(i);
    }
    for (num w = fill; w < words; w++) cr[w] = cr[w - fill];
    cr[0] = (cr[0] & ~15u) | 1;
    for (num i = 4; i <= last; i++) {
        num p = 3 * i + 1 + (i & 1);
        if (p > 65535 || p * p > top) break;
        if (cr[i >> 5] & 1u << (i & 31)) continue;
        num gap = ((i & 1 ? 2 : 4) * p + 1) / 3, step = 2 * p, j = p * p / 3;
        if (last >= gap)
            for (num lim = last - gap; j <= lim; j += step) SET(j), SET(j + gap);
        if (j <= last) SET(j);
    }
    if ((last & 31) < 31) cr[words - 1] |= ~0u << ((last & 31) + 1);
    for (num k = 0; k < words; k++)
        for (num b = ~cr[k]; b; b &= b - 1) { num i = (k << 5) + __builtin_ctz(b); total = fold(total, 3 * i + 1 + (i & 1)); }
    return drop(cr), total;
}
#undef SET

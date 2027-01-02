#include "kit.h"

num sieve(num seed, num n, num u) {
    (void)u;
    num top = n + seed % 1000;
    if (top < 3) return top == 2 ? 2 : 0;
    num total = fold(2, 3), pairs = (top - 1) / 6;
    num last = 2 * pairs + (top - 6 * pairs >= 5), words = (last >> 5) + 1;
    num *cr = zeros(words - 1, 4), fill = words < 385 ? words : 385;
    for (num i = 0; i < fill * 32; i++) {
        num p = 3 * i + 1 + (i & 1);
        if (p % 5 == 0 || p % 7 == 0 || p % 11 == 0) cr[i >> 5] |= 1u << (i & 31);
    }
    for (num w = fill; w < words; w++) cr[w] = cr[w - fill];
    cr[0] = (cr[0] & ~15u) | 1;
    for (num i = 4; i <= last; i++) {
        num p = 3 * i + 1 + (i & 1);
        if (p > 65535 || p * p > top) break;
        if (cr[i >> 5] & (1u << (i & 31))) continue;
        num gap = ((i & 1) ? 2 * p + 1 : 4 * p + 1) / 3;
        for (num j = p * p / 3; j <= last; j += 2 * p) {
            cr[j >> 5] |= 1u << (j & 31);
            if (j + gap <= last) cr[(j + gap) >> 5] |= 1u << ((j + gap) & 31);
        }
    }
    if ((last & 31) < 31) cr[words - 1] |= ~0u << ((last & 31) + 1);
    for (num k = 0; k < words; k++)
        for (num bits = ~cr[k]; bits; bits &= bits - 1) {
            num i = (k << 5) + (num)__builtin_ctz(bits);
            total = fold(total, 3 * i + 1 + (i & 1));
        }
    drop(cr);
    return total;
}

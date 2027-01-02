#include "kit.h"

#define B 100000000u
typedef struct { num *d, len; } Big;

static Big mul(Big a, Big b, ulong *s, num *d) {
    num n = a.len + b.len, i = 0, len = 1;
    memset(s, 0, (size_t)n * 8);
    for (; i + 2 <= a.len; i += 2) {
        ulong a0 = a.d[i], a1 = a.d[i + 1], *o = s + i, p = 0;
        num j = 0;
        for (; j + 4 <= b.len; j += 4) {
            ulong b0 = b.d[j], b1 = b.d[j + 1], b2 = b.d[j + 2], b3 = b.d[j + 3];
            o[j] += a0 * b0 + p, o[j + 1] += a0 * b1 + a1 * b0;
            o[j + 2] += a0 * b2 + a1 * b1, o[j + 3] += a0 * b3 + a1 * b2, p = a1 * b3;
        }
        o[j] += p;
        for (; j < b.len; j++) o[j] += a0 * b.d[j], o[j + 1] += a1 * b.d[j];
    }
    if (i < a.len) for (num j = 0; j < b.len; j++) s[i + j] += (ulong)a.d[i] * b.d[j];
    ulong rem = 0;
    for (i = 0; i < n; i++) { rem += s[i], d[i] = (num)(rem % B), rem /= B; if (d[i]) len = i + 1; }
    return (Big){d, len};
}

static Big prod(num *dice, num n, num **pool, ulong *s) {
    if (n > 8) {
        Big a = prod(dice, n / 2, pool, s), b = prod(dice, n - n / 2, pool, s);
        num *d = *pool;
        *pool += a.len + b.len;
        return mul(a, b, s, d);
    }
    num *d = *pool, len = 1;
    *pool += 12, d[0] = 1;
    for (num i = 0; i < n; i++) {
        ulong x = roll(dice) | 1, rem = 0;
        for (num k = 0; k < len; k++) rem += d[k] * x, d[k] = (num)(rem % B), rem /= B;
        while (rem) d[len++] = (num)(rem % B), rem /= B;
    }
    return (Big){d, len};
}

num bigint(num dice, num n, num rounds) {
    num total = 0, *pool = need(((size_t)n * 32 + 512) * 4);
    ulong *s = need(((size_t)n * 4 + 64) * 8);
    char *buf = need((size_t)n * 22 + 64);
    while (rounds--) {
        num *cur = pool;
        Big a = prod(&dice, n, &cur, s), b = prod(&dice, n, &cur, s);
        b.d[0]++;
        Big p = mul(a, b, s, cur);
        char *at = buf, tmp[12];
        int k = 0;
        num hi = p.d[p.len - 1];
        do tmp[k++] = (char)('0' + hi % 10), hi /= 10; while (hi);
        while (k--) *at++ = tmp[k];
        for (num i = p.len - 1; i--; at += 8) {
            num v = p.d[i], h = v / 10000, l = v - h * 10000;
            for (int c = 3; c >= 0; c--) at[c] = (char)('0' + h % 10), h /= 10, at[c + 4] = (char)('0' + l % 10), l /= 10;
        }
        total = fold(total, fnv(buf, (num)(at - buf)));
    }
    drop(pool), drop(s), drop(buf);
    return total;
}
#undef B

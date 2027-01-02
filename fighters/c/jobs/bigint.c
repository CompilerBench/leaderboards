#include "kit.h"

#define B 100000000u
typedef struct { num *d, len; } Big;

static Big mul(Big a, Big b, ulong *s, num *d) {
    num n = a.len + b.len, i = 0, len = 1;
    memset(s, 0, (ulong)n * 8);
    for (; i + 2 <= a.len; i += 2) {
        ulong x = a.d[i], y = a.d[i + 1], *o = s + i, p = 0;
        for (num j = 0; j < b.len; j++) { ulong v = b.d[j]; o[j] += x * v + p, p = y * v; }
        o[b.len] += p;
    }
    if (i < a.len) for (num j = 0; j < b.len; j++) s[i + j] += (ulong)a.d[i] * b.d[j];
    ulong rem = 0;
    for (i = 0; i < n; i++) { rem += s[i], d[i] = rem % B, rem /= B; if (d[i]) len = i + 1; }
    return (Big){d, len};
}

static Big prod(num *dice, num n, num **pool, ulong *s) {
    if (n > 8) {
        Big a = prod(dice, n / 2, pool, s), b = prod(dice, n - n / 2, pool, s);
        num *d = *pool;
        return *pool += a.len + b.len, mul(a, b, s, d);
    }
    num *d = *pool, len = 1;
    *pool += 12, d[0] = 1;
    while (n--) {
        ulong x = roll(dice) | 1, rem = 0;
        for (num k = 0; k < len; k++) rem += d[k] * x, d[k] = rem % B, rem /= B;
        while (rem) d[len++] = rem % B, rem /= B;
    }
    return (Big){d, len};
}

num bigint(num dice, num n, num rounds) {
    num total = 0, *pool = need(((ulong)n * 32 + 512) * 4);
    ulong *s = need(((ulong)n * 4 + 64) * 8);
    char *buf = need((ulong)n * 22 + 64);
    while (rounds--) {
        num *cur = pool;
        Big a = prod(&dice, n, &cur, s), b = prod(&dice, n, &cur, s);
        b.d[0]++;
        Big p = mul(a, b, s, cur);
        char *at = buf, t[8];
        for (num i = p.len; i--;) {
            num v = p.d[i], m = i + 1 < p.len ? 8 : 0, k = 0;
            do t[k++] = '0' + v % 10, v /= 10; while (v || k < m);
            while (k--) *at++ = t[k];
        }
        total = fold(total, hash(buf, at - buf));
    }
    return drop(pool), drop(s), drop(buf), total;
}
#undef B

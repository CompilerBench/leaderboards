#include "kit.h"

typedef __uint128_t u128;
typedef struct { ulong *d; num len; } Big;
#define B 10000000000000000ULL

static inline ulong split(u128 r, u128 *q) {
    u128 k = ((u128)(ulong)(r >> 54) * 16615349947311448411ULL) >> 63, m = r - k * B;
    while (m >= B) m -= B, k++;
    return *q = k, m;
}

static Big mul(Big a, Big b, u128 *s, ulong *d) {
    num n = a.len + b.len, i = 0, len = 1;
    memset(s, 0, n * sizeof *s);
    for (; i + 2 <= a.len; i += 2) {
        u128 x = a.d[i], y = a.d[i + 1], *o = s + i, p = 0;
        for (num j = 0; j < b.len; j++) { u128 v = b.d[j]; o[j] += x * v + p, p = y * v; }
        o[b.len] += p;
    }
    if (i < a.len) for (num j = 0; j < b.len; j++) s[i + j] += (u128)a.d[i] * b.d[j];
    u128 r = 0;
    for (i = 0; i < n; i++) { r += s[i], d[i] = split(r, &r); if (d[i]) len = i + 1; }
    return (Big){d, len};
}

static Big prod(num *dice, num n, ulong **pool, u128 *s) {
    if (n > 8) {
        Big a = prod(dice, n / 2, pool, s), b = prod(dice, n - n / 2, pool, s);
        ulong *d = *pool;
        return *pool += a.len + b.len, mul(a, b, s, d);
    }
    ulong *d = *pool;
    num len = 1;
    *pool += 6, d[0] = 1;
    while (n) {
        ulong x = roll(dice) | 1;
        if (--n) x *= roll(dice) | 1, n--;
        u128 r = 0;
        for (num k = 0; k < len; k++) r += (u128)d[k] * x, d[k] = split(r, &r);
        while (r) d[len++] = split(r, &r);
    }
    return (Big){d, len};
}

num bigint(num d, num n, num rounds) {
    num total = 0;
    ulong *pool = need((ulong)n * 128 + 2048);
    u128 *s = need((ulong)n * 32 + 1024);
    char *buf = need((ulong)n * 22 + 64);
    while (rounds--) {
        ulong *cur = pool;
        Big a = prod(&d, n, &cur, s), b = prod(&d, n, &cur, s);
        b.d[0]++;
        Big p = mul(a, b, s, cur);
        char *at = buf, t[16];
        for (num i = p.len; i--;) {
            ulong v = p.d[i];
            num m = i + 1 < p.len ? 16 : 0, k = 0;
            do t[k++] = '0' + v % 10, v /= 10; while (v || k < m);
            while (k--) *at++ = t[k];
        }
        total = fold(total, hash(buf, at - buf));
    }
    return drop(pool), drop(s), drop(buf), total;
}
#undef B

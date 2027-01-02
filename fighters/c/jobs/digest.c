#include <math.h>
#include "kit.h"

static num K[64], H0[8];
static inline num ror(num x, num n) { return x >> n | x << (32 - n); }

#define R(k, v) do { \
    num t1 = h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + (g ^ (e & (f ^ g))) + (k) + (v); \
    num t2 = (ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) | (c & (a | b))); \
    h = g, g = f, f = e, e = d + t1, d = c, c = b, b = a, a = t1 + t2; \
} while (0)

static void sha_blk(num s[8], const num in[16]) {
    num w[16], a = s[0], b = s[1], c = s[2], d = s[3], e = s[4], f = s[5], g = s[6], h = s[7];
    memcpy(w, in, 64);
    for (int i = 0; i < 16; i++) R(K[i], w[i]);
    for (int i = 16; i < 64; i++) {
        num x = w[(i + 1) & 15], y = w[(i + 14) & 15];
        w[i & 15] += (ror(x, 7) ^ ror(x, 18) ^ (x >> 3)) + w[(i + 9) & 15] + (ror(y, 17) ^ ror(y, 19) ^ (y >> 10));
        R(K[i], w[i & 15]);
    }
    s[0] += a, s[1] += b, s[2] += c, s[3] += d, s[4] += e, s[5] += f, s[6] += g, s[7] += h;
}
#undef R

num digest(num dice, num n, num rounds) {
    if (!K[0])
        for (int i = 2, f = 0; f < 64; i++) {
            int d = 2;
            while (i % d) d++;
            if (d != i) continue;
            double c = cbrt(i), r = sqrt(i);
            K[f] = (num)((c - (int)c) * 4294967296.0);
            if (f < 8) H0[f] = (num)((r - (int)r) * 4294967296.0);
            f++;
        }
    num s[8], blk[16], full = n / 64, rem = n & 63;
    memcpy(s, H0, 32);
    if (full) {
        u32x4 v = lcg4(&dice);
        for (num b = 0; b < full; b++) {
            for (int i = 0; i < 16; i++) { u32x4 t = v >> 24; blk[i] = t[0] << 24 | t[1] << 16 | t[2] << 8 | t[3]; dice = v[3], v = adv4(v); }
            sha_blk(s, blk);
        }
    }
    memset(blk, 0, 64);
    for (num i = 0; i < rem; i++) blk[i >> 2] |= (roll(&dice) >> 24) << (24 - (i & 3) * 8);
    blk[rem >> 2] |= 0x80u << (24 - (rem & 3) * 8);
    if (rem >= 56) sha_blk(s, blk), memset(blk, 0, 64);
    ulong bits = (ulong)n * 8;
    blk[14] = (num)(bits >> 32), blk[15] = (num)bits, sha_blk(s, blk);
    memset(blk, 0, 64);
    blk[8] = 0x80000000u, blk[15] = 256;
    while (rounds--) memcpy(blk, s, 32), memcpy(s, H0, 32), sha_blk(s, blk);
    return s[0];
}

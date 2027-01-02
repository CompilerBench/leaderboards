#include "kit.h"

typedef double Pair __attribute__((vector_size(16), aligned(8)));

static void fill(num *d, double *m, num n, num rs, num cs) {
    for (num i = 0; i < n; i++)
        for (num j = 0; j < n; j++) m[i * rs + j * cs] = (roll(d) >> 8) % 1000;
}

num matrix(num d, num n, num) {
    num row = (n + 7) & ~7u, pad = (n + 3) & ~3u, rk = row / 2, total = 0;
    double *a = zeros((ulong)pad * row, 8), *b = zeros((ulong)pad * row, 8);
    num *out = need((ulong)pad * pad * 4);
    fill(&d, a, n, row, 1), fill(&d, b, n, 1, row);
    for (num s = 0; s < n; s += 32) {
        num e = s + 32 < n ? s + 32 : n;
        for (num i = 0; i < n; i += 2) {
            const Pair *x = (const Pair *)(a + (ulong)i * row), *y = x + rk;
            for (num j = s; j < e; j += 4) {
                const Pair *p = (const Pair *)(b + (ulong)j * row);
                Pair sum[8] = {0};
                for (num k = 0; k < rk; k++) {
                    Pair A = x[k], B = y[k];
                    for (num m = 0; m < 4; m++) { Pair P = p[m * rk + k]; sum[m] += A * P, sum[m + 4] += B * P; }
                }
                num *o = out + (ulong)i * pad + j;
                for (int m = 0; m < 4; m++) o[m] = (num)(sum[m][0] + sum[m][1]), o[pad + m] = (num)(sum[m + 4][0] + sum[m + 4][1]);
            }
        }
    }
    for (num i = 0; i < n; i++)
        for (num j = 0; j < n; j++) total = fold(total, out[(ulong)i * pad + j]);
    return drop(out), drop(a), drop(b), total;
}

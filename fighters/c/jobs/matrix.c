#include "kit.h"

typedef double f64x2 __attribute__((vector_size(16), aligned(8)));

static void fill(num *d, double *m, num n, num rs, num cs) {
    for (num i = 0; i < n; i++)
        for (num j = 0; j < n; j++) m[i * rs + j * cs] = (roll(d) >> 8) % 1000;
}

num matrix(num d, num n, num u) {
    (void)u;
    num row = (n + 7) & ~7u, nb = (n + 3) & ~3u, rk = row / 2, total = 0;
    double *a = zeros((size_t)n * row, 8), *b = zeros((size_t)nb * row, 8);
    fill(&d, a, n, row, 1), fill(&d, b, n, 1, row);
    for (num i = 0; i < n; i++) {
        const f64x2 *ar = (const f64x2 *)(a + (size_t)i * row);
        for (num j = 0; j < n; j += 4) {
            const f64x2 *b0 = (const f64x2 *)(b + (size_t)j * row), *b1 = b0 + rk, *b2 = b1 + rk, *b3 = b2 + rk;
            f64x2 s0 = {0}, s1 = {0}, s2 = {0}, s3 = {0}, t0 = {0}, t1 = {0}, t2 = {0}, t3 = {0};
            for (num k = 0; k < rk; k += 2) {
                f64x2 a0 = ar[k], a1 = ar[k + 1];
                s0 += a0 * b0[k], t0 += a1 * b0[k + 1], s1 += a0 * b1[k], t1 += a1 * b1[k + 1];
                s2 += a0 * b2[k], t2 += a1 * b2[k + 1], s3 += a0 * b3[k], t3 += a1 * b3[k + 1];
            }
            f64x2 r[4] = {s0 + t0, s1 + t1, s2 + t2, s3 + t3};
            for (num c = 0; c < 4 && j + c < n; c++) total = fold(total, (num)(r[c][0] + r[c][1]));
        }
    }
    drop(a), drop(b);
    return total;
}

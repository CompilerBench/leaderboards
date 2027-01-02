#include "kit.h"

num sort(num d, num n, num u) {
    (void)u;
    ushort *keys = need((size_t)n * 2);
    num *out = need((size_t)n * 4), pos[4097] = {0}, total = 0, i = 0;
    if (n >= 4) {
        u32x4 v = lcg4(&d);
        for (; i + 4 <= n; i += 4) {
            u32x4 k = v >> 20;
            num k0 = k[0], k1 = k[1], k2 = k[2], k3 = k[3];
            keys[i] = (ushort)k0, keys[i + 1] = (ushort)k1, keys[i + 2] = (ushort)k2, keys[i + 3] = (ushort)k3;
            pos[k0 + 1]++, pos[k1 + 1]++, pos[k2 + 1]++, pos[k3 + 1]++;
            d = v[3], v = adv4(v);
        }
    }
    for (; i < n; i++) pos[(keys[i] = (ushort)(roll(&d) >> 20)) + 1]++;
    for (i = 1; i < 4097; i++) pos[i] += pos[i - 1];
    for (i = 0; i < n; i++) out[pos[keys[i]]++] = i ^ keys[i];
    for (i = 0; i + 4 <= n; i += 4)
        total = total * 923521 + out[i] * 29791 + out[i + 1] * 961 + out[i + 2] * 31 + out[i + 3];
    for (; i < n; i++) total = fold(total, out[i]);
    drop(keys), drop(out);
    return total;
}

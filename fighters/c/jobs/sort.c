#include "kit.h"

num sort(num d, num n, num) {
    ushort *keys = need((ulong)n * 2);
    num *out = need((ulong)n * 4), pos[4097] = {0}, total = 0, i = 0;
    for (; i < n; i++) pos[(keys[i] = roll(&d) >> 20) + 1]++;
    for (i = 1; i < 4097; i++) pos[i] += pos[i - 1];
    for (i = 0; i < n; i++) out[pos[keys[i]]++] = i ^ keys[i];
    for (i = 0; i + 4 <= n; i += 4)
        total = total * 923521 + out[i] * 29791 + out[i + 1] * 961 + out[i + 2] * 31 + out[i + 3];
    for (; i < n; i++) total = fold(total, out[i]);
    return drop(keys), drop(out), total;
}

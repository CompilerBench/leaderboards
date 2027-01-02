#include "kit.h"

num words(num d, num n, num) {
    num sz = 16, total = 0;
    while (sz <= n) sz <<= 1;
    ulong *tab = zeros(sz, 8);
    num *hs = zeros(sz, 4);
    for (num i = 0; i < n; i++) {
        num len = 3 + (roll(&d) >> 30), h = 2166136261u;
        ulong w = 0;
        for (num j = 0; j < len; j++) { num c = 'a' + (roll(&d) >> 24 & 15); w = w << 8 | c, h = (h ^ c) * 16777619; }
        w <<= (6 - len) * 8;
        num at = h & (sz - 1);
        while (tab[at] && (tab[at] ^ w) << 16) at = (at + 1) & (sz - 1);
        tab[at] = (tab[at] | w) - (1ULL << 48), hs[at] = h;
    }
    for (num k = 0; k < 10; k++) {
        ulong e;
        num at = take(tab, sz, &e), c = (ushort)-(e >> 48);
        if (e) total = fold(total, hs[at] + c);
    }
    return drop(hs), drop(tab), total;
}

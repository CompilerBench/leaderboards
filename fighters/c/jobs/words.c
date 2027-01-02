#include "kit.h"

static num spell(ulong w) {
    num h = 2166136261u;
    for (int i = 0; i < 6; i++, w <<= 8) { num c = (num)(w >> 40) & 255; h = c ? (h ^ c) * 16777619 : h; }
    return h;
}
static num cnt(ulong e) { return (num)(65536 - (e >> 48)); }

num words(num d, num n, num u) {
    (void)u;
    num sz = 16, total = 0, used = 0;
    while (sz <= n * 2) sz <<= 1;
    ulong *tab = zeros(sz, 8);
    for (num i = 0; i < n; i++) {
        num len = 3 + (roll(&d) >> 30);
        ulong w = 0;
        for (num j = 0; j < len; j++) w = w << 8 | ('a' + (roll(&d) >> 24 & 15));
        w <<= (6 - len) * 8;
        num at = (num)((w * 0x9e3779b97f4a7c15ULL) >> 32) & (sz - 1);
        while (tab[at] && ((tab[at] ^ w) << 16)) at = (at + 1) & (sz - 1);
        tab[at] = (tab[at] | w) - (1ULL << 48);
    }
    for (num i = 0; i < sz; i++) { num c = cnt(tab[i]); used += tab[i] != 0, total += spell(tab[i]) * c * c; }
    drop(tab);
    return total ^ used;
}

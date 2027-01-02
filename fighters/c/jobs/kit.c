#include "kit.h"

char *say(char *o, num *d) {
    num n = 3 + (roll(d) >> 30);
    for (num i = 0; i < n; i++) o[i] = 'a' + (roll(d) >> 24 & 15);
    return o[n] = 0, o + n;
}

char *dec(char *o, num v) {
    char t[12];
    num n = 0;
    do t[n++] = '0' + v % 10, v /= 10; while (v);
    while (n--) *o++ = t[n];
    return o;
}

void bytes(num d, byte *p, num n) {
    num l[4], a = 1664525u, c = 1013904223u, i = 0;
    for (int k = 0; k < 4; k++) l[k] = d = next(d);
    for (int k = 0; k < 2; k++) c *= a + 1, a *= a;
    for (; i + 4 <= n; i += 4)
        for (int k = 0; k < 4; k++) p[i + k] = l[k] >> 24, l[k] = l[k] * a + c;
    for (int k = 0; i < n; i++, k++) p[i] = l[k] >> 24;
}

num hash(const void *p, num n) {
    num h = 2166136261u;
    for (const byte *s = p; n--; s++) h = (h ^ *s) * 16777619;
    return h;
}

num take(ulong *w, num n, ulong *out) {
    ulong best = 0;
    num at = 0;
    for (num i = 0; i < n; i++) if (w[i] - 1 < best - 1) best = w[i], at = i;
    return w[at] = 0, *out = best, at;
}

#ifndef ARENA_GUARD
__attribute__((noinline)) static void *sure(void *p) { if (!p) exit(1); return p; }
void *need(size_t n) { return sure(malloc(n ? n : 1)); }
void *zeros(size_t c, size_t s) { return sure(calloc(c ? c : 1, s ? s : 1)); }
void *grow(void *p, size_t n) { return sure(realloc(p, n ? n : 1)); }
void drop(void *p) { free(p); }
#endif

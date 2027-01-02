#include "kit.h"

num word(num *d, char *o) {
    num n = 3 + (roll(d) >> 30);
    for (num i = 0; i < n; i++) o[i] = 'a' + (roll(d) >> 24 & 15);
    return o[n] = 0, n;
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

Buf make(num c) { return c = c < 64 ? 64 : c, (Buf){need(c), 0, c}; }
void more(Buf *b, num a) { b->at = grow(b->at, b->room = (b->len + a + 32) * 2); }
void dec(Buf *b, num v) {
    char t[12], *o;
    num n = 0;
    do t[n++] = '0' + v % 10, v /= 10; while (v);
    for (o = spot(b, n), b->len += n; n--;) *o++ = t[n];
}

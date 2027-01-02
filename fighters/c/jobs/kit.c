#include "kit.h"
#include <stdlib.h>
#ifdef ARENA_GUARD
#include <sys/mman.h>
#include <unistd.h>
#endif

num word(num *d, char *o) {
    num n = 3 + (roll(d) >> 30);
    for (num i = 0; i < n; i++) o[i] = (char)('a' + (roll(d) >> 24 & 15));
    return o[n] = 0, n;
}

num fnv(const void *p, num n) {
    num h = 2166136261u;
    for (const byte *s = p; n--; s++) h = (h ^ *s) * 16777619;
    return h;
}

ulong take(ulong *w, num n) {
    ulong best = 0; num at = 0;
    for (num i = 0; i < n; i++) if (w[i] - 1 < best - 1) best = w[i], at = i;
    return w[at] = 0, best;
}

#ifdef ARENA_GUARD
static size_t pg;
static void *ga(size_t sz) {
    if (!pg) pg = (size_t)sysconf(_SC_PAGESIZE);
    size_t w = sz ? sz : 1, m = ((w + pg - 1) / pg + 2) * pg;
    byte *b = mmap(NULL, m, PROT_READ | PROT_WRITE, MAP_PRIVATE | MAP_ANONYMOUS, -1, 0);
    if (b == MAP_FAILED) exit(1);
    mprotect(b + m - pg, pg, PROT_NONE);
    ((size_t *)b)[0] = m, ((size_t *)b)[1] = sz;
    return b + m - pg - w;
}
static size_t *gh(void *p) { return (size_t *)(((uintptr_t)p & ~(pg - 1)) - pg); }
void *need(size_t n) { return ga(n); }
void *zeros(size_t c, size_t s) { return ga(c * s); }
void drop(void *p) { if (p) { size_t *h = gh(p); munmap(h, h[0]); } }
void *grow(void *o, size_t n) {
    void *p = ga(n);
    if (o) { size_t *h = gh(o); memcpy(p, o, h[1] < n ? h[1] : n), munmap(h, h[0]); }
    return p;
}
#else
__attribute__((noinline)) static void *sure(void *p) { if (!p) exit(1); return p; }
void *need(size_t n) { return sure(malloc(n ? n : 1)); }
void *zeros(size_t c, size_t s) { return sure(calloc(c ? c : 1, s ? s : 1)); }
void *grow(void *p, size_t n) { return sure(realloc(p, n ? n : 1)); }
void drop(void *p) { free(p); }
#endif

Buf bnew(num c) { return c = c < 64 ? 64 : c, (Buf){need(c), 0, c}; }
void bmore(Buf *b, num a) { b->at = grow(b->at, b->room = (b->len + a + 32) * 2); }
void bnum(Buf *b, num v) {
    char t[12]; num n = 0;
    do t[n++] = (char)('0' + v % 10), v /= 10; while (v);
    if (b->len + n >= b->room) bmore(b, n);
    while (n--) b->at[b->len++] = t[n];
}

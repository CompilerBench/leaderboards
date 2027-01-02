#include "tests/test.h"
#include <sys/mman.h>
#include <unistd.h>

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

#include "jobs/kit.c"
#include "main.c"

#define D(x) void test_##x(void);
JOBS(D)
#undef D
void run_tests(void) {
#define R(x) test_##x();
JOBS(R)
#undef R
}

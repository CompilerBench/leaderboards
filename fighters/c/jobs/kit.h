#ifndef KIT_H
#define KIT_H
#include <stddef.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

typedef uint32_t num;
typedef uint64_t ulong;
typedef uint16_t ushort;
typedef uint8_t byte;
typedef const char *str;
typedef num Job(num, num, num);
#define JOBS(X) X(base64) X(bigint) X(csv) X(dates) X(digest) X(files) X(json) X(life) \
    X(lru) X(markdown) X(matrix) X(mix) X(nbody) X(parse) X(regex) X(route) \
    X(shapes) X(sieve) X(snapshots) X(sort) X(squeeze) X(trees) X(vm) X(words)
#define D(x) Job x;
JOBS(D)
#undef D

static inline num next(num x) { return x * 1664525u + 1013904223u; }
static inline num roll(num *d) { return *d = next(*d); }
static inline num fold(num t, num v) { return t * 31 + v; }

char *say(char *o, num *d), *dec(char *o, num v);
static inline char *put(char *o, str s, size_t n) { return memcpy(o, s, n), o + n; }
static inline char *cat(char *o, str s) { return put(o, s, strlen(s)); }
#define lit(o, s) put(o, s, sizeof(s) - 1)

void bytes(num d, byte *p, num n);
num hash(const void *p, num n), take(ulong *w, num n, ulong *out);
void *need(size_t n), *zeros(size_t c, size_t s), *grow(void *p, size_t n), drop(void *p);
#endif

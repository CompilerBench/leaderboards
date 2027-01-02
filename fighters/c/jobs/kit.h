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
Job base64, bigint, csv, dates, digest, files, json, life, lru, markdown, matrix, mix;
Job nbody, parse, regex, route, shapes, sieve, snapshots, sort, squeeze, trees, vm, words;

static inline num next(num x) { return x * 1664525u + 1013904223u; }
static inline num roll(num *d) { return *d = next(*d); }
static inline num fold(num t, num v) { return t * 31 + v; }

num word(num *d, char *o), hash(const void *p, num n), take(ulong *w, num n, ulong *out);
void *need(size_t n), *zeros(size_t c, size_t s), *grow(void *p, size_t n), drop(void *p);

typedef struct { char *at; num len, room; } Buf;
Buf make(num c);
__attribute__((noinline)) void more(Buf *b, num a);
static inline char *spot(Buf *b, num a) { if (b->len + a >= b->room) more(b, a); return b->at + b->len; }
static inline void push(Buf *b, char c) { *spot(b, 1) = c, b->len++; }
static inline void put(Buf *b, str s, num n) { memcpy(spot(b, n), s, n), b->len += n; }
static inline void cat(Buf *b, str s) { put(b, s, strlen(s)); }
static inline void say(Buf *b, num *d) { b->len += word(d, spot(b, 8)); }
#define lit(b, s) put(b, s, sizeof(s) - 1)
void dec(Buf *b, num v);
#endif

#ifndef KIT_H
#define KIT_H
#include <stddef.h>
#include <stdint.h>
#include <string.h>

typedef uint32_t num;
typedef uint64_t ulong;
typedef uint16_t ushort;
typedef uint8_t byte;
typedef num u32x4 __attribute__((vector_size(16), aligned(4)));
typedef num Job(num, num, num);
Job base64, bigint, csv, dates, digest, files, json, life, lru, markdown, matrix, mix;
Job nbody, parse, regex, route, shapes, sieve, snapshots, sort, squeeze, trees, vm, words;

static inline num next(num x) { return x * 1664525u + 1013904223u; }
static inline num roll(num *d) { return *d = next(*d); }
static inline num fold(num t, num v) { return t * 31 + v; }
static inline u32x4 lcg4(num *d) { num a = roll(d), b = roll(d), c = roll(d), e = roll(d); return (u32x4){a, b, c, e}; }
static inline u32x4 adv4(u32x4 v) { return v * 158984081u + 2868466484u; }

num word(num *d, char *o);
num fnv(const void *p, num n);
ulong take(ulong *w, num n);
void *need(size_t n);
void *zeros(size_t c, size_t s);
void *grow(void *p, size_t n);
void drop(void *p);

typedef struct { char *at; num len, room; } Buf;
Buf bnew(num cap);
__attribute__((noinline)) void bmore(Buf *b, num add);
static inline void bch(Buf *b, char c) { if (b->len + 1 >= b->room) bmore(b, 1); b->at[b->len++] = c; }
static inline void bput(Buf *b, const char *s, num n) { if (b->len + n >= b->room) bmore(b, n); memcpy(b->at + b->len, s, n), b->len += n; }
static inline void bstr(Buf *b, const char *s) { bput(b, s, (num)strlen(s)); }
static inline void bword(Buf *b, num *d) { if (b->len + 8 >= b->room) bmore(b, 8); b->len += word(d, b->at + b->len); }
#define blit(b, s) bput(b, s, sizeof(s) - 1)
void bnum(Buf *b, num v);
#endif

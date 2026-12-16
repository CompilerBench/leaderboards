#include "api.h"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parse_u32(const char *text, uint32_t *out) {
    uint32_t n = 0;
    if (*text == '\0') return 0;
    for (; *text; ++text) {
        if (*text < '0' || *text > '9') return 0;
        uint32_t d = (uint32_t)(*text - '0');
        if (n > (UINT32_MAX - d) / 10u) return 0;
        n = n * 10u + d;
    }
    *out = n;
    return 1;
}

static uint32_t mix(uint32_t seed, uint32_t count) {
    uint32_t x = seed;
    for (uint32_t i = 0; i < count; ++i) {
        x ^= x >> 13;
        x *= UINT32_C(1597334677);
        x ^= x >> 15;
        x += i ^ UINT32_C(2654435761);
    }
    return x;
}

/* Ring edges ensure every vertex is reached. Two fixed-order computed edges
   add visits with a larger working set. The answer records traversal order. */
static int walk(uint32_t seed, uint32_t n, uint32_t rounds, uint32_t *out) {
    if (n < 2 || n > (UINT32_C(1) << 20) || (n & (n - 1u))) return 0;
    uint32_t *queue = malloc(n * sizeof(*queue));
    unsigned char *seen = malloc(n * sizeof(*seen));
    if (!queue || !seen) { free(queue); free(seen); return 0; }
    uint32_t sum = seed, mask = n - 1u;
    for (uint32_t pass = 0; pass < rounds; ++pass) {
        uint32_t start = (seed + pass) & mask;
        memset(seen, 0, n);
        seen[start] = 1;
        queue[0] = start;
        uint32_t tail = 1u;
        for (uint32_t head = 0; head < tail; ++head) {
            uint32_t u = queue[head];
            sum = (sum ^ u) * UINT32_C(16777619);
            uint32_t edges[] = {(u + 1u) & mask, (u * 131u + seed) & mask, (u ^ (u >> 3u) ^ seed) & mask};
            for (unsigned j = 0; j < sizeof(edges) / sizeof(*edges); ++j) {
                uint32_t v = edges[j];
                if (!seen[v]) { seen[v] = 1; queue[tail++] = v; }
            }
        }
        if (tail != n) { free(queue); free(seen); return 0; }
    }
    free(queue);
    free(seen);
    *out = sum;
    return 1;
}

static const char *number(const char *p, uint32_t *value) {
    *value = 0;
    while (*p >= '0' && *p <= '9') *value = *value * 10u + (uint32_t)(*p++ - '0');
    return p;
}

static uint32_t evaluate(const char *p) {
    uint32_t total = 0;
    do {
        uint32_t term, next;
        p = number(p, &term);
        while (*p == '*') { p = number(p + 1, &next); term *= next; }
        total += term;
    } while (*p++ == '+');
    return total;
}

static uint32_t parse_pipeline(uint32_t seed, uint32_t count) {
    uint32_t total = 0;
    for (uint32_t i = 0; i < count; ++i) {
        char input[64];
        uint32_t x = seed ^ (i * 1664525u);
        int len = snprintf(input, sizeof(input), "%u+%u*%u+%u",
                           (unsigned)(x & 1023u), (unsigned)((x >> 10u) & 1023u),
                           (unsigned)((x >> 20u) & 1023u), (unsigned)(i & 1023u));
        if (len < 0 || (size_t)len >= sizeof(input)) abort();
        total += evaluate(input) ^ i;
    }
    return total;
}

int main(int argc, char **argv) {
    uint32_t seed, count, result;
    if (argc < 3 || !parse_u32(argv[2], &seed)) return 2;
    if (strcmp(argv[1], "project") == 0 && argc == 3) {
        result = project(seed);
    } else if (argc >= 4 && parse_u32(argv[3], &count) && count <= 10000000u) {
        if (strcmp(argv[1], "mix") == 0 && argc == 4) {
            result = mix(seed, count);
        } else if (strcmp(argv[1], "parse") == 0 && argc == 4) {
            result = parse_pipeline(seed, count);
        } else if (strcmp(argv[1], "walk") == 0 && argc == 5) {
            uint32_t rounds;
            if (!parse_u32(argv[4], &rounds) || rounds > 32u || !walk(seed, count, rounds, &result)) return 2;
        } else return 2;
    } else return 2;
    printf("%08x\n", (unsigned)result);
    return 0;
}


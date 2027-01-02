#include "kit.h"

static void plant(num *t, size_t leaves, num seed) {
    t[1] = seed;
    for (size_t i = 1; i < leaves; i++) { num v = next(t[i]); t[i * 2] = v, t[i * 2 + 1] = v + 1; }
}

static num sum(num *t, size_t leaves) {
    for (size_t i = leaves - 1; i > 0; i--) t[i] += (t[i * 2] * 31) ^ t[i * 2 + 1];
    return t[1];
}

num trees(num seed, num depth, num rounds) {
    num leaves = 1u << depth, *kept = need((size_t)leaves * 8), *work = need((size_t)leaves * 8), total = 0;
    plant(kept, leaves, seed);
    for (num r = 0; r < rounds; r++) plant(work, leaves, seed + r), total = total * 33 + sum(work, leaves);
    total ^= sum(kept, leaves);
    drop(work), drop(kept);
    return total;
}

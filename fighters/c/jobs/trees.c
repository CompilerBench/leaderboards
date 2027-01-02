#include "kit.h"

num trees(num seed, num depth, num rounds) {
    num leaves = 1u << depth, *kept = need((ulong)leaves * 8), *work = need((ulong)leaves * 8), total = 0;
    for (num r = 0; r <= rounds; r++) {
        num *t = r ? work : kept;
        t[1] = r ? seed + r - 1 : seed;
        for (ulong i = 1; i < leaves; i++) { num v = next(t[i]); t[i * 2] = v, t[i * 2 + 1] = v + 1; }
        for (ulong i = leaves - 1; i > 0; i--) t[i] += (t[i * 2] * 31) ^ t[i * 2 + 1];
        if (r) total = total * 33 + t[1];
    }
    return total ^= kept[1], drop(work), drop(kept), total;
}

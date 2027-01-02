#include "kit.h"

typedef struct { num key, l, r; } Node;

num snapshots(num d, num n, num u) {
    (void)u;
    Node *nd = zeros(n + 1, sizeof *nd);
    num first[8192] = {0}, total = 0;
    for (num i = 1; i <= n; i++) {
        num key = roll(&d) >> 12, id = 1;
        for (int j = 0; j < 3; j++) {
            num sl = (1048576 | key) >> (16 - 4 * j);
            if (!first[sl]) first[sl] = i; else id = first[sl];
        }
        if (i == 1) { nd[1].key = key; continue; }
        for (;;) {
            num nk = nd[id].key;
            if (key == nk) break;
            num *side = key < nk ? &nd[id].l : &nd[id].r;
            if (!*side) { *side = i, nd[i].key = key; break; }
            id = *side;
        }
    }
    for (num i = 0; i < n; i++) {
        num ver = roll(&d) % n + 1, key = roll(&d) >> 12, id = 1;
        for (int j = 0; j < 3; j++) { num k = first[(1048576 | key) >> (16 - 4 * j)]; if (k && k <= ver) id = k; }
        for (;;) {
            num nk = nd[id].key, nxt = key < nk ? nd[id].l : nd[id].r;
            if (key == nk || !nxt || nxt > ver) break;
            id = nxt;
        }
        total = fold(total, nd[id].key);
    }
    drop(nd);
    return total;
}

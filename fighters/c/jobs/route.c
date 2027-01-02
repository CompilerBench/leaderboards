#include "kit.h"

typedef struct { num to, cost; } Road;
typedef struct { num at, link; } Stop;

num route(num d, num n, num) {
    Road(*rd)[5] = need((ulong)n * sizeof *rd);
    for (num i = 0; i < n; i++) {
        for (int k = 0; k < 4; k++) { num to = roll(&d) % n; rd[i][k] = (Road){to, 1 + (roll(&d) >> 24)}; }
        rd[i][4] = (Road){(i + 1) % n, 200};
    }
    num *best = need((ulong)n * 4), cap = n * 4 + 16, used = 2, ring[512] = {1}, total = 0;
    memset(best, 255, (ulong)n * 4), best[0] = 0;
    Stop *st = need((ulong)cap * sizeof *st);
    st[1] = (Stop){0, 0};
    for (num far = 0, emp = 0; emp < 512; far++, emp++)
        while (ring[far & 511]) {
            emp = 0;
            Stop s = st[ring[far & 511]];
            ring[far & 511] = s.link;
            if (best[s.at] != far) continue;
            for (int k = 0; k < 5; k++) {
                Road r = rd[s.at][k];
                num dist = far + r.cost;
                if (dist < best[r.to]) {
                    best[r.to] = dist;
                    if (used == cap) st = grow(st, (ulong)(cap *= 2) * sizeof *st);
                    st[used] = (Stop){r.to, ring[dist & 511]}, ring[dist & 511] = used++;
                }
            }
        }
    for (num i = 0; i < n; i++) total = fold(total, best[i]);
    return drop(st), drop(best), drop(rd), total;
}

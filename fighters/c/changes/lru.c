#include "kit.h"

typedef struct { num key, val, since, prev, link; } Place;

num lru(num d, num room, num steps) {
    if (!room) return 0;
    num cnt = room + 1, keys = room * 2, total = 0;
    Place *p = need(cnt * sizeof *p);
    for (num i = 0; i < cnt; i++) p[i] = (Place){keys, 0, 0, (i + room) % cnt, (i + 1) % cnt};
    num *at = zeros(keys + 1, 4);
    for (num step = 0; step < steps; step++) {
        num x = roll(&d), key = (x >> 8) % keys, i = at[key], val = p[i].val;
        if (!i || step - p[i].since >= room) {
            val = 1, i = i ? i : p[0].link, at[p[i].key] = 0, at[key] = i, p[i].key = key, p[i].val = x, p[i].since = step;
        }
        Place *e = p + i;
        p[e->prev].link = e->link, p[e->link].prev = e->prev;
        e->prev = p[0].prev, e->link = 0, p[e->prev].link = i, p[0].prev = i;
        total = fold(total, val);
    }
    drop(at), drop(p);
    return total;
}

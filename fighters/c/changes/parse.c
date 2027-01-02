#include "kit.h"

typedef struct { num sum, sign, prod; byte op; } Frame;

static num value(const char *s, num x) {
    Frame st[9], c = {0, 0, 0, '+'};
    int dep = 0;
    for (;;) {
        byte ch = (byte)*s++;
        num v = x;
        if (ch == ' ') continue;
        if (ch == '(') { st[dep++] = c, c = (Frame){0, 0, 0, '+'}; continue; }
        if (ch == ')' || !ch) { v = c.sum + c.sign * c.prod; if (!ch) return v; c = st[--dep]; }
        else if (ch < '0') { c.op = ch; continue; }
        else if (ch <= '9') { v = ch - '0'; while ((byte)*s >= '0' && (byte)*s <= '9') v = v * 10 + (num)(*s++ - '0'); }
        if (c.op == '*') c.prod *= v;
        else if (c.op == '/') { if (!v) return 57005; c.prod /= v; }
        else c.sum += c.sign * c.prod, c.sign = 44 - c.op, c.prod = v;
    }
}

num parse(num seed, num terms, num rounds) {
    static const char signs[4][3] = {" + ", " - ", " * ", " / "};
    Buf out = bnew(terms * 11 + 16);
    num d = seed, open = 0, total = 0;
    for (num i = 0; i < terms; i++) {
        if (i) bput(&out, signs[roll(&d) >> 28 & 3], 3);
        if (roll(&d) >> 30 == 0 && open < 8) bch(&out, '('), open++;
        num v = roll(&d);
        if (v >> 28) bnum(&out, v >> 8 & 65535); else bch(&out, 'x');
        if (roll(&d) >> 30 == 0 && open) bch(&out, ')'), open--;
    }
    while (open--) bch(&out, ')');
    bch(&out, 0);
    for (num r = 0; r < rounds; r++) total = total * 33 + value(out.at, seed + r);
    drop(out.at);
    return total;
}

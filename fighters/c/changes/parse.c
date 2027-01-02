#include "kit.h"

typedef struct { num sum, sign, prod; byte op; } Frame;

static num value(str s, num x) {
    Frame st[9], c = {0, 0, 0, '+'};
    int dep = 0;
    for (;;) {
        num v = x;
        while (*s == ' ') s++;
        byte ch = *s++;
        if (ch == '(') { st[dep++] = c, c = (Frame){0, 0, 0, '+'}; continue; }
        if (ch >= '0' && ch <= '9') { v = ch - '0'; while (*s >= '0' && *s <= '9') v = v * 10 + *s++ - '0'; }
    apply:
        if (c.op == '*') c.prod *= v;
        else if (c.op == '/') { if (!v) return 57005; c.prod /= v; }
        else c.sum += c.sign * c.prod, c.sign = 44 - c.op, c.prod = v;
        while (*s == ' ') s++;
        ch = *s++;
        if (ch == ')' || !ch) {
            v = c.sum + c.sign * c.prod;
            if (!ch) return v;
            c = st[--dep];
            goto apply;
        }
        c.op = ch;
    }
}

num parse(num seed, num terms, num rounds) {
    static const char signs[4][3] = {" + ", " - ", " * ", " / "};
    Buf out = make(terms * 11 + 16), *o = &out;
    num d = seed, open = 0, total = 0;
    for (num i = 0; i < terms; i++) {
        if (i) put(o, signs[roll(&d) >> 28 & 3], 3);
        if (!(roll(&d) >> 30) && open < 8) push(o, '('), open++;
        num v = roll(&d);
        if (v >> 28) dec(o, v >> 8 & 65535); else push(o, 'x');
        if (!(roll(&d) >> 30) && open) push(o, ')'), open--;
    }
    while (open--) push(o, ')');
    push(o, 0);
    for (num r = 0; r < rounds; r++) total = total * 33 + value(out.at, seed + r);
    return drop(out.at), total;
}

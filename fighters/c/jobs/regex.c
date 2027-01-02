#include "kit.h"

typedef struct { byte lo, hi; ulong bef; } Spot;
typedef struct { Spot sp[64]; int ns; ulong ends, st[64]; byte to[64][128]; } Re;

static ulong grp(Re *r, str *p, ulong bef) {
    ulong ends = 0, now = bef;
    for (byte c; (c = *(*p)++) && c != ')';) {
        if (c == '(') now = grp(r, p, now);
        else if (c == '|') ends |= now, now = bef;
        else if (c == '+') r->sp[r->ns - 1].bef |= now;
        else {
            byte hi = c;
            if (c == '[') c = *(*p)++, hi = **p == '-' ? ((*p)++, *(*p)++) : c, (*p)++;
            r->sp[r->ns] = (Spot){c, hi, now}, now = 1ULL << r->ns++;
        }
    }
    return ends | now;
}

static void compile(Re *r, str p) {
    r->ns = 1, r->st[0] = 1, p++, r->ends = grp(r, &p, 1);
    int n = 1;
    for (int s = 0; s < n; s++) {
        ulong bef = r->st[s] & r->ends ? 1 : r->st[s], aft[128] = {0};
        for (int i = 1; i < r->ns; i++)
            if (r->sp[i].bef & bef)
                for (int c = r->sp[i].lo; c <= r->sp[i].hi; c++) aft[c] |= 1ULL << i;
        for (int c = 0; c < 128; c++) {
            ulong t = aft[c] | 1;
            int to = 0;
            while (to < n && r->st[to] != t) to++;
            if (to == n) r->st[n++] = t;
            r->to[s][c] = to;
        }
    }
}

num regex(num d, num n, num) {
    static const str ends[] = {"com", "org", "net"};
    Buf out = make(n * 21 + 16);
    for (num i = 0; i < n; i++) {
        if (i) push(&out, ' ');
        num k = roll(&d) >> 30;
        say(&out, &d);
        if (!(k & 1)) dec(&out, roll(&d) >> 20 & 255);
        if (k < 3) push(&out, '@'), say(&out, &d), push(&out, '.'), put(&out, k == 2 ? "xyz" : ends[roll(&d) % 3], 3);
    }
    Re re = {0};
    compile(&re, "([a-z]+[0-9]+@[a-z]+[.](com|org|net))");
    num total = 0;
    byte s = 0;
    for (num i = 0; i < out.len; i++) {
        s = re.to[s][(byte)out.at[i]];
        if (re.st[s] & re.ends) total = fold(total, i + 1);
    }
    return drop(out.at), total;
}

#include "kit.h"

typedef struct { byte lo, hi; ulong before; } Spot;
typedef struct { Spot sp[64]; int ns; ulong ends, st[64]; byte nxt[64][128]; } Re;

static ulong grp(Re *r, const char **p, ulong before) {
    ulong ends = 0, now = before;
    for (byte c; (c = (byte)*(*p)++) && c != ')';) {
        if (c == '(') now = grp(r, p, now);
        else if (c == '|') ends |= now, now = before;
        else if (c == '+') r->sp[r->ns - 1].before |= now;
        else {
            byte hi = c;
            if (c == '[') { c = (byte)*(*p)++; hi = **p == '-' ? ((*p)++, (byte)*(*p)++) : c; (*p)++; }
            ulong bit = 1ULL << r->ns;
            r->sp[r->ns++] = (Spot){c, hi, now};
            now = bit;
        }
    }
    return ends | now;
}

static void compile(Re *r, const char *p) {
    memset(r, 0, sizeof *r);
    r->ns = 1, r->st[0] = 1, p++;
    r->ends = grp(r, &p, 1);
    int n = 1;
    for (int s = 0; s < n; s++) {
        ulong bef = (r->st[s] & r->ends) ? 1 : r->st[s], aft[128] = {0};
        for (int i = 1; i < r->ns; i++)
            if (r->sp[i].before & bef)
                for (int c = r->sp[i].lo; c <= r->sp[i].hi; c++) aft[c] |= 1ULL << i;
        for (int c = 0; c < 128; c++) {
            ulong t = aft[c] | 1;
            int to = 0;
            while (to < n && r->st[to] != t) to++;
            if (to == n) r->st[n++] = t;
            r->nxt[s][c] = (byte)to;
        }
    }
}

num regex(num d, num n, num u) {
    (void)u;
    static const char *const ends[] = {"com", "org", "net"};
    Buf out = bnew(n * 21 + 16);
    for (num i = 0; i < n; i++) {
        if (i) bch(&out, ' ');
        num k = roll(&d) >> 30;
        bword(&out, &d);
        if ((k & 1) == 0) bnum(&out, roll(&d) >> 20 & 255);
        if (k < 3) bch(&out, '@'), bword(&out, &d), bch(&out, '.'), bput(&out, k == 2 ? "xyz" : ends[roll(&d) % 3], 3);
    }
    Re re;
    compile(&re, "([a-z]+[0-9]+@[a-z]+[.](com|org|net))");
    num total = 0;
    byte s = 0;
    for (num i = 0; i < out.len; i++) {
        s = re.nxt[s][(byte)out.at[i]];
        if (re.st[s] & re.ends) total = fold(total, i + 1);
    }
    drop(out.at);
    return total;
}

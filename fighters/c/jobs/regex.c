#include "kit.h"

typedef struct { byte lo, hi; ulong bef; } Spot;

static ulong grp(Spot *sp, int *ns, str *p, ulong bef) {
    ulong ends = 0, now = bef;
    for (byte c; (c = *(*p)++) && c != ')';) {
        if (c == '(') now = grp(sp, ns, p, now);
        else if (c == '|') ends |= now, now = bef;
        else if (c == '+') sp[*ns - 1].bef |= now;
        else {
            byte hi = c;
            if (c == '[') c = *(*p)++, hi = **p == '-' ? ((*p)++, *(*p)++) : c, (*p)++;
            sp[*ns] = (Spot){c, hi, now}, now = 1ULL << (*ns)++;
        }
    }
    return ends | now;
}

num regex(num d, num n, num) {
    static const str tld[] = {"com", "org", "net"};
    Buf out = make(n * 21 + 16), *o = &out;
    for (num i = 0; i < n; i++) {
        if (i) push(o, ' ');
        num k = roll(&d) >> 30;
        say(o, &d);
        if (!(k & 1)) dec(o, roll(&d) >> 20 & 255);
        if (k < 3) push(o, '@'), say(o, &d), push(o, '.'), put(o, k == 2 ? "xyz" : tld[roll(&d) % 3], 3);
    }
    Spot sp[32] = {0};
    int ns = 1, m = 1;
    str pat = "[a-z]+[0-9]+@[a-z]+[.](com|org|net)";
    ulong ends = grp(sp, &ns, &pat, 1), st[32] = {1};
    byte to[32][128], s = 0;
    for (int i = 0; i < m; i++) {
        ulong bef = st[i] & ends ? 1 : st[i], aft[128] = {0};
        for (int j = 1; j < ns; j++)
            if (sp[j].bef & bef) for (int c = sp[j].lo; c <= sp[j].hi; c++) aft[c] |= 1ULL << j;
        for (int c = 0; c < 128; c++) {
            ulong t = aft[c] | 1;
            int k = 0;
            while (k < m && st[k] != t) k++;
            if (k == m) st[m++] = t;
            to[i][c] = k;
        }
    }
    num total = 0;
    for (num i = 0; i < out.len; i++) {
        s = to[s][(byte)out.at[i]];
        if (st[s] & ends) total = fold(total, i + 1);
    }
    return drop(out.at), total;
}

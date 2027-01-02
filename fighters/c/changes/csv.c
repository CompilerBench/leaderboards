#include <stdlib.h>
#include "kit.h"

static const char *const cities[] = {"cairo", "lima", "oslo", "tokyo"};

static void cell(Buf *o, const char *s, num n, char end) {
    if (memchr(s, '"', n) || memchr(s, ',', n)) {
        bch(o, '"');
        for (num i = 0; i < n; i++) { if (s[i] == '"') bch(o, '"'); bch(o, s[i]); }
        bch(o, '"');
    } else bput(o, s, n);
    bch(o, end);
}

static num rcell(const char **p, char *o) {
    num n = 0;
    if (**p == '"') {
        for (++*p; **p != '"' || (*p)[1] == '"'; ++*p) { if (**p == '"') ++*p; o[n++] = **p; }
        ++*p;
    } else while (**p && **p != ',' && **p != '\n') o[n++] = *(*p)++;
    if (**p) ++*p;
    return o[n] = 0, n;
}

num csv(num d, num n, num u) {
    (void)u;
    Buf out = bnew(n * 32 + 32);
    blit(&out, "city,note,amount\n");
    for (num r = 0; r < n; r++) {
        const char *c = cities[roll(&d) >> 30];
        num q = roll(&d) >> 31;
        char note[24], ex[8];
        num nl = word(&d, note);
        if (q) { num el = word(&d, ex); note[nl++] = ',', note[nl++] = ' ', note[nl++] = '"'; for (num k = 0; k < el; k++) note[nl++] = ex[k]; note[nl++] = '"'; }
        cell(&out, c, (num)strlen(c), ','), cell(&out, note, nl, ',');
        num amt = roll(&d) >> 20;
        if (roll(&d) >> 29) bnum(&out, amt); else blit(&out, "n/a");
        bch(&out, '\n');
    }
    bch(&out, 0);
    num *sums = zeros(n + 4, 4), ns = 4, total = 0;
    char c[16], note[32], amt[16];
    const char *at = strchr(out.at, '\n') + 1;
    for (num r = 0; r < n; r++) {
        rcell(&at, c);
        num nl = rcell(&at, note);
        rcell(&at, amt);
        int i = 0;
        while (strcmp(c, cities[i]) != 0) i++;
        if (*amt == 'n') sums[ns++] = r + 1; else sums[i] += (num)strtoul(amt, NULL, 10) + nl;
    }
    for (num i = 0; i < ns; i++) total = fold(total, sums[i]);
    drop(sums), drop(out.at);
    return total;
}

#include "kit.h"

static const str cities[] = {"cairo", "lima", "oslo", "tokyo"};

static void cell(Buf *o, str s, char end) {
    if (strpbrk(s, "\",")) {
        push(o, '"');
        for (; *s; s++) { if (*s == '"') push(o, '"'); push(o, *s); }
        push(o, '"');
    } else cat(o, s);
    push(o, end);
}

static num field(str *p, char *o) {
    num n = 0;
    if (**p == '"') {
        for (++*p; **p != '"' || (*p)[1] == '"'; ++*p) { if (**p == '"') ++*p; o[n++] = **p; }
        ++*p;
    } else while (**p && **p != ',' && **p != '\n') o[n++] = *(*p)++;
    if (**p) ++*p;
    return o[n] = 0, n;
}

num csv(num d, num n, num) {
    Buf out = make(n * 32 + 32);
    lit(&out, "city,note,amount\n");
    for (num r = 0; r < n; r++) {
        str c = cities[roll(&d) >> 30];
        num q = roll(&d) >> 31;
        char note[24];
        num nl = word(&d, note);
        if (q) memcpy(note + nl, ", \"", 4), nl += 3 + word(&d, note + nl + 3), note[nl++] = '"', note[nl] = 0;
        cell(&out, c, ','), cell(&out, note, ',');
        num amt = roll(&d) >> 20;
        if (roll(&d) >> 29) dec(&out, amt); else cat(&out, "n/a");
        push(&out, '\n');
    }
    push(&out, 0);
    num *sums = zeros(n + 4, 4), ns = 4, total = 0;
    char c[16], note[32], amt[16];
    str at = strchr(out.at, '\n') + 1;
    for (num r = 0; r < n; r++) {
        field(&at, c);
        num nl = field(&at, note);
        field(&at, amt);
        int i = 0;
        while (strcmp(c, cities[i]) != 0) i++;
        if (*amt == 'n') sums[ns++] = r + 1; else sums[i] += atoi(amt) + nl;
    }
    for (num i = 0; i < ns; i++) total = fold(total, sums[i]);
    return drop(sums), drop(out.at), total;
}

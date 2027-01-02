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
    str s = *p;
    num n = 0;
    if (*s == '"') {
        for (s++; *s != '"' || s[1] == '"'; s++) o[n++] = *s == '"' ? *++s : *s;
        s++;
    } else while (*s && *s != ',' && *s != '\n') o[n++] = *s++;
    return *p = s + !!*s, o[n] = 0, n;
}

num csv(num d, num n, num) {
    Buf out = make(n * 32 + 32), *o = &out;
    lit(o, "city,note,amount\n");
    char c[16], note[32], amt[16];
    for (num r = 0; r < n; r++) {
        str city = cities[roll(&d) >> 30];
        num q = roll(&d) >> 31, nl = word(&d, note);
        if (q) memcpy(note + nl, ", \"", 4), nl += 3 + word(&d, note + nl + 3), note[nl++] = '"', note[nl] = 0;
        cell(o, city, ','), cell(o, note, ',');
        num val = roll(&d) >> 20;
        if (roll(&d) >> 29) dec(o, val); else lit(o, "n/a");
        push(o, '\n');
    }
    push(o, 0);
    num *sums = zeros(n + 4, 4), ns = 4, total = 0;
    str at = strchr(out.at, '\n') + 1;
    for (num r = 0; r < n; r++) {
        field(&at, c);
        num nl = field(&at, note), i = 0;
        field(&at, amt);
        while (strcmp(c, cities[i]) != 0) i++;
        if (*amt == 'n') sums[ns++] = r + 1; else sums[i] += atoi(amt) + nl;
    }
    for (num i = 0; i < ns; i++) total = fold(total, sums[i]);
    return drop(sums), drop(out.at), total;
}

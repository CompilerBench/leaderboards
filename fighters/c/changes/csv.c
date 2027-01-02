#include "kit.h"

num csv(num d, num n, num) {
    static const str cities[] = {"cairo", "lima", "oslo", "tokyo"};
    char *buf = need((ulong)n * 36 + 32), *o = lit(buf, "city,note,amount\n"), c[16], note[32], amt[16];
    for (num r = 1; r <= n; r++) {
        str city = cities[roll(&d) >> 30];
        num q = roll(&d) >> 31;
        o = cat(o, city), *o++ = ',';
        if (q) *o++ = '"', o = say(o, &d), o = lit(o, ", \"\""), o = say(o, &d), o = lit(o, "\"\"\"");
        else o = say(o, &d);
        *o++ = ',';
        num val = roll(&d) >> 20;
        o = roll(&d) >> 29 ? dec(o, val) : lit(o, "n/a"), *o++ = '\n';
    }
    *o = 0;
    num *sums = zeros(n + 4, 4), ns = 4, total = 0;
    str s = strchr(buf, '\n') + 1;
    for (num r = 1; r <= n; r++) {
        for (int f = 0; f < 3; f++) {
            char *t = f ? (f == 1 ? note : amt) : c;
            if (*s == '"') { for (s++; *s != '"' || s[1] == '"'; s++) *t++ = *s == '"' ? *++s : *s; s++; }
            else while (*s && *s != ',' && *s != '\n') *t++ = *s++;
            *t = 0, s += !!*s;
        }
        num i = 0;
        while (strcmp(c, cities[i]) != 0) i++;
        if (*amt == 'n') sums[ns++] = r; else sums[i] += atoi(amt) + strlen(note);
    }
    for (num i = 0; i < ns; i++) total = fold(total, sums[i]);
    return drop(sums), drop(buf), total;
}

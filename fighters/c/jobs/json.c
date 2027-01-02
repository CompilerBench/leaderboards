#include "kit.h"

static void ws(const char **p) { while (**p == ' ' || **p == '\n' || **p == '\r' || **p == '\t') (*p)++; }

static num rnum(const char **p) {
    ws(p);
    num v = 0;
    while (**p >= '0' && **p <= '9') v = v * 10 + (num)(*(*p)++ - '0');
    return v;
}

static num rstr(const char **p) {
    ws(p);
    num n = 0;
    for (++*p; **p && **p != '"'; (*p)++, n++) if (**p == '\\') (*p)++;
    if (**p == '"') (*p)++;
    return n;
}

num json(num d, num n, num u) {
    (void)u;
    Buf out = bnew(n * 96 + 16);
    bch(&out, '[');
    for (num id = 0; id < n; id++) {
        if (id) bch(&out, ',');
        blit(&out, "{\"id\":"), bnum(&out, id);
        blit(&out, ",\"name\":\""), bword(&out, &d);
        blit(&out, "\",\"score\":"), bnum(&out, roll(&d) >> 12);
        if (roll(&d) >> 31) blit(&out, ",\"good\":true,\"tags\":[");
        else blit(&out, ",\"good\":false,\"tags\":[");
        for (num k = 0, t = roll(&d) >> 30; k < t; k++) {
            if (k) bch(&out, ',');
            bch(&out, '"'), bword(&out, &d), bch(&out, '"');
        }
        blit(&out, "]}");
    }
    bput(&out, "]", 2);
    const char *p = out.at;
    num total = 0;
    if (ws(&p), *p == '[') p++;
    while (ws(&p), *p && *p != ']') {
        if (*p == ',') p++;
        if (ws(&p), *p == '{') p++;
        num id = 0, nl = 0, sc = 0, tags = 0, good = 0;
        while (ws(&p), *p && *p != '}') {
            if (*p == ',') p++;
            ws(&p);
            char k = p[1];
            rstr(&p), ws(&p);
            if (*p == ':') p++;
            if (k == 'i') id = rnum(&p);
            else if (k == 'n') nl = rstr(&p);
            else if (k == 's') sc = rnum(&p);
            else if (k == 'g') ws(&p), good = *p == 't', p += good ? 4 : 5;
            else if (k == 't') {
                if (ws(&p), *p == '[') p++;
                while (ws(&p), *p && *p != ']') { if (*p == ',') p++; rstr(&p), tags++; }
                if (*p == ']') p++;
            }
        }
        if (*p == '}') p++;
        total = fold(total, id + nl + tags + (good ? sc : 0));
    }
    drop(out.at);
    return total;
}

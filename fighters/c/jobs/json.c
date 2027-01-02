#include "kit.h"

static char ws(str *p) { while (**p && (byte)**p <= ' ') (*p)++; return **p; }
static num numval(str *p) {
    ws(p);
    num v = 0;
    while (**p >= '0' && **p <= '9') v = v * 10 + *(*p)++ - '0';
    return v;
}
static num text(str *p) {
    ws(p);
    num n = 0;
    for (++*p; **p && **p != '"'; (*p)++, n++) if (**p == '\\') (*p)++;
    return *p += **p == '"', n;
}

num json(num d, num n, num) {
    char *buf = need((ulong)n * 96 + 32), *o = buf;
    *o++ = '[';
    for (num id = 0; id < n; id++) {
        if (id) *o++ = ',';
        o = say(lit(dec(lit(o, "{\"id\":"), id), ",\"name\":\""), &d);
        o = dec(lit(o, "\",\"score\":"), roll(&d) >> 12);
        num g = roll(&d) >> 31;
        o = put(o, g ? ",\"good\":true,\"tags\":[" : ",\"good\":false,\"tags\":[", 22 - g);
        for (num k = 0, t = roll(&d) >> 30; k < t; k++) {
            if (k) *o++ = ',';
            *o++ = '"', o = say(o, &d), *o++ = '"';
        }
        o = lit(o, "]}");
    }
    *o++ = ']', *o = 0;
    str p = buf;
    num total = 0;
    if (ws(&p) == '[') p++;
    while (ws(&p) && *p != ']') {
        p += *p == ',';
        if (ws(&p) == '{') p++;
        num id = 0, nl = 0, sc = 0, tags = 0, good = 0;
        while (ws(&p) && *p != '}') {
            p += *p == ',';
            ws(&p);
            char k = p[1];
            text(&p);
            p += ws(&p) == ':';
            if (k == 'i') id = numval(&p);
            else if (k == 'n') nl = text(&p);
            else if (k == 's') sc = numval(&p);
            else if (k == 'g') good = ws(&p) == 't', p += 5 - good;
            else if (k == 't') {
                p += ws(&p) == '[';
                while (ws(&p) && *p != ']') p += *p == ',', text(&p), tags++;
                p += *p == ']';
            }
        }
        p += *p == '}';
        total = fold(total, id + nl + tags + (good ? sc : 0));
    }
    return drop(buf), total;
}

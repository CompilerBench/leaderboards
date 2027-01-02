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
    if (**p == '"') (*p)++;
    return n;
}

num json(num d, num n, num) {
    Buf out = make(n * 96 + 16);
    push(&out, '[');
    for (num id = 0; id < n; id++) {
        if (id) push(&out, ',');
        lit(&out, "{\"id\":"), dec(&out, id);
        lit(&out, ",\"name\":\""), say(&out, &d);
        lit(&out, "\",\"score\":"), dec(&out, roll(&d) >> 12);
        num g = roll(&d) >> 31;
        put(&out, g ? ",\"good\":true,\"tags\":[" : ",\"good\":false,\"tags\":[", 22 - g);
        for (num k = 0, t = roll(&d) >> 30; k < t; k++) {
            if (k) push(&out, ',');
            push(&out, '"'), say(&out, &d), push(&out, '"');
        }
        lit(&out, "]}");
    }
    put(&out, "]", 2);
    str p = out.at;
    num total = 0;
    if (ws(&p) == '[') p++;
    while (ws(&p) && *p != ']') {
        if (*p == ',') p++;
        if (ws(&p) == '{') p++;
        num id = 0, nl = 0, sc = 0, tags = 0, good = 0;
        while (ws(&p) && *p != '}') {
            if (*p == ',') p++;
            ws(&p);
            char k = p[1];
            text(&p);
            if (ws(&p) == ':') p++;
            if (k == 'i') id = numval(&p);
            else if (k == 'n') nl = text(&p);
            else if (k == 's') sc = numval(&p);
            else if (k == 'g') good = ws(&p) == 't', p += 5 - good;
            else if (k == 't') {
                if (ws(&p) == '[') p++;
                while (ws(&p) && *p != ']') { if (*p == ',') p++; text(&p), tags++; }
                if (*p == ']') p++;
            }
        }
        if (*p == '}') p++;
        total = fold(total, id + nl + tags + (good ? sc : 0));
    }
    return drop(out.at), total;
}

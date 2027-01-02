#include "kit.h"

static void phrase(Buf *o, num *d) {
    for (num k = 3 + (roll(d) >> 29); k--; push(o, ' ')) {
        num r = roll(d) >> 28;
        if (r < 2) { str m = r ? "`" : "**"; put(o, m, 2 - r), say(o, d), put(o, m, 2 - r); }
        else if (r < 4) push(o, "<&"[r - 2]);
        else say(o, d);
    }
}

static void tag(Buf *o, str p, str t) { cat(o, p), cat(o, t), push(o, '>'); }

static void elem(Buf *o, str t, str a, str e) {
    while (a < e && *a == ' ') a++;
    while (e > a && e[-1] == ' ') e--;
    tag(o, "<", t);
    char *p = spot(o, (num)(e - a) * 7 + 8);
    for (int b = 0, c = 0; a < e; a++) {
        if (*a == '*' && a + 1 < e && a[1] == '*') b = !b, memcpy(p, b ? "<b>" : "</b>", 4 - b), p += 4 - b, a++;
        else if (*a == '`') c = !c, memcpy(p, c ? "<code>" : "</code>", 7 - c), p += 7 - c;
        else if (*a == '<') memcpy(p, "&lt;", 5), p += 4;
        else if (*a == '&') memcpy(p, "&amp;", 6), p += 5;
        else *p++ = *a;
    }
    o->len = (num)(p - o->at), tag(o, "</", t);
}

num markdown(num d, num blocks, num) {
    Buf doc = make(blocks * 80 + 16), *b = &doc;
    for (num i = 0; i < blocks; i++) {
        num k = roll(&d) >> 29;
        if (!k) put(b, "###", 1 + (roll(&d) >> 30) % 3), push(b, ' ');
        else if (k < 4) lit(b, "- ");
        if (k == 5) { for (num c = 2 + (roll(&d) >> 31); c--; phrase(b, &d)) lit(b, "| "); push(b, '|'); }
        else if (k != 4) phrase(b, &d);
        push(b, '\n');
    }
    put(b, "\n", 2);
    Buf out = make(doc.len * 2 + 64), *o = &out;
    str in = "";
    for (char *l = doc.at, *e; (e = strchr(l, '\n')); l = e + 1) {
        *e = 0;
        str ar = *l == '-' ? "ul" : *l == '|' ? "table" : "";
        if (*ar != *in) {
            if (*in) tag(o, "</", in), push(o, '\n');
            if (*ar) tag(o, "<", ar), push(o, '\n');
            in = ar;
        }
        if (!*l) continue;
        if (*l == '-') elem(o, "li", l + 2, e);
        else if (*l == '|') { lit(o, "<tr>"); for (char *p; (p = strchr(++l, '|')); l = p) elem(o, "td", l, p); lit(o, "</tr>"); }
        else if (*l == '#') { num n = strspn(l, "#"); char h[] = {'h', '0' + n, 0}; elem(o, h, l + n + 1, e); }
        else elem(o, "p", l, e);
        push(o, '\n');
    }
    num ans = hash(out.at, out.len);
    return drop(doc.at), drop(out.at), ans;
}

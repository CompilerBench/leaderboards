#include "kit.h"

static char *phrase(char *o, num *d) {
    for (num k = 3 + (roll(d) >> 29); k--; *o++ = ' ') {
        num r = roll(d) >> 28;
        if (r < 2) { str m = r ? "`" : "**"; o = put(say(put(o, m, 2 - r), d), m, 2 - r); }
        else if (r < 4) *o++ = "<&"[r - 2];
        else o = say(o, d);
    }
    return o;
}

static char *tag(char *o, str p, str t) { return o = cat(cat(o, p), t), *o++ = '>', o; }

static char *elem(char *o, str t, str a, str e) {
    while (a < e && *a == ' ') a++;
    while (e > a && e[-1] == ' ') e--;
    o = tag(o, "<", t);
    for (int b = 0, c = 0; a < e; a++)
        if (*a == '*' && a + 1 < e && a[1] == '*') b = !b, o = put(o, b ? "<b>" : "</b>", 4 - b), a++;
        else if (*a == '`') c = !c, o = put(o, c ? "<code>" : "</code>", 7 - c);
        else if (*a == '<') o = lit(o, "&lt;");
        else if (*a == '&') o = lit(o, "&amp;");
        else *o++ = *a;
    return tag(o, "</", t);
}

num markdown(num d, num blocks, num) {
    char *doc = need((ulong)blocks * 360 + 64), *b = doc;
    for (num i = 0; i < blocks; i++) {
        num k = roll(&d) >> 29;
        if (!k) b = put(b, "###", 1 + (roll(&d) >> 30) % 3), *b++ = ' ';
        else if (k < 4) b = lit(b, "- ");
        if (k == 5) { for (num c = 2 + (roll(&d) >> 31); c--;) b = phrase(lit(b, "| "), &d); *b++ = '|'; }
        else if (k != 4) b = phrase(b, &d);
        *b++ = '\n';
    }
    *b++ = '\n', *b = 0;
    char *out = need((ulong)(b - doc) * 5 + (ulong)blocks * 20 + 64), *o = out;
    str in = "";
    for (char *l = doc, *e; (e = strchr(l, '\n')); l = e + 1) {
        *e = 0;
        str ar = *l == '-' ? "ul" : *l == '|' ? "table" : "";
        if (*ar != *in) {
            if (*in) o = tag(o, "</", in), *o++ = '\n';
            if (*ar) o = tag(o, "<", ar), *o++ = '\n';
            in = ar;
        }
        if (!*l) continue;
        if (*l == '-') o = elem(o, "li", l + 2, e);
        else if (*l == '|') { o = lit(o, "<tr>"); for (char *p; (p = strchr(++l, '|')); l = p) o = elem(o, "td", l, p); o = lit(o, "</tr>"); }
        else if (*l == '#') { num n = strspn(l, "#"); char h[] = {'h', '0' + n, 0}; o = elem(o, h, l + n + 1, e); }
        else o = elem(o, "p", l, e);
        *o++ = '\n';
    }
    num ans = hash(out, o - out);
    return drop(doc), drop(out), ans;
}

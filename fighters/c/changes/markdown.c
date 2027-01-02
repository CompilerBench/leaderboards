#include "kit.h"

static void phrase(Buf *o, num *d) {
    for (num k = 3 + (roll(d) >> 29); k--; push(o, ' ')) {
        num r = roll(d) >> 28;
        if (r < 2) { str m = r ? "`" : "**"; put(o, m, 2 - r), say(o, d), put(o, m, 2 - r); }
        else if (r < 4) push(o, "<&"[r - 2]);
        else say(o, d);
    }
}

static inline void tag(Buf *o, str p, str t) { cat(o, p), cat(o, t), push(o, '>'); }

static void elem(Buf *o, str t, str a, str e) {
    while (a < e && *a == ' ') a++;
    while (e > a && e[-1] == ' ') e--;
    tag(o, "<", t);
    for (int b = 0, c = 0; a < e; a++) {
        if (*a == '*' && a + 1 < e && a[1] == '*') b = !b, put(o, b ? "<b>" : "</b>", 4 - b), a++;
        else if (*a == '`') c = !c, put(o, c ? "<code>" : "</code>", 7 - c);
        else if (*a == '<') lit(o, "&lt;");
        else if (*a == '&') lit(o, "&amp;");
        else push(o, *a);
    }
    tag(o, "</", t);
}

num markdown(num d, num blocks, num) {
    Buf doc = make(blocks * 80 + 16);
    for (num i = 0; i < blocks; i++) {
        num k = roll(&d) >> 29;
        if (!k) put(&doc, "###", 1 + (roll(&d) >> 30) % 3), push(&doc, ' ');
        else if (k < 4) lit(&doc, "- ");
        if (k == 5) { for (num c = 2 + (roll(&d) >> 31); c--; phrase(&doc, &d)) cat(&doc, "| "); push(&doc, '|'); }
        else if (k != 4) phrase(&doc, &d);
        push(&doc, '\n');
    }
    put(&doc, "\n", 2);
    Buf out = make(doc.len * 2 + 64);
    str in = "";
    for (char *l = doc.at, *e; (e = strchr(l, '\n')); l = e + 1) {
        *e = 0;
        str ar = *l == '-' ? "ul" : *l == '|' ? "table" : "";
        if (strcmp(ar, in) != 0) {
            if (*in) tag(&out, "</", in), push(&out, '\n');
            if (*ar) tag(&out, "<", ar), push(&out, '\n');
            in = ar;
        }
        if (!*l) continue;
        if (*l == '-') elem(&out, "li", l + 2, e);
        else if (*l == '|') { cat(&out, "<tr>"); for (char *b; (b = strchr(++l, '|')); l = b) elem(&out, "td", l, b); cat(&out, "</tr>"); }
        else if (*l == '#') { num n = strspn(l, "#"); elem(&out, (str[]){"", "h1", "h2", "h3"}[n], l + n + 1, e); }
        else elem(&out, "p", l, e);
        push(&out, '\n');
    }
    num ans = hash(out.at, out.len);
    return drop(doc.at), drop(out.at), ans;
}

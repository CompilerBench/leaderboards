#include "kit.h"

static void phrase(Buf *o, num *d) {
    for (num k = 3 + (roll(d) >> 29); k--; bch(o, ' ')) {
        num dr = roll(d) >> 28;
        if (dr < 2) { const char *m = dr ? "`" : "**"; num n = dr ? 1 : 2; bput(o, m, n), bword(o, d), bput(o, m, n); }
        else if (dr < 4) bch(o, "<&"[dr - 2]);
        else bword(o, d);
    }
}

static inline void tag(Buf *o, const char *p, const char *t) { bstr(o, p), bstr(o, t), bch(o, '>'); }

static void elem(Buf *o, const char *t, const char *a, const char *e) {
    while (a < e && *a == ' ') a++;
    while (e > a && e[-1] == ' ') e--;
    tag(o, "<", t);
    int b = 0, c = 0;
    for (; a < e; a++) {
        if (*a == '*' && a + 1 < e && a[1] == '*') b = !b, bput(o, b ? "<b>" : "</b>", b ? 3 : 4), a++;
        else if (*a == '`') c = !c, bput(o, c ? "<code>" : "</code>", c ? 6 : 7);
        else if (*a == '<') blit(o, "&lt;");
        else if (*a == '&') blit(o, "&amp;");
        else bch(o, *a);
    }
    tag(o, "</", t);
}

num markdown(num d, num blocks, num u) {
    (void)u;
    Buf doc = bnew(blocks * 80 + 16);
    for (num i = 0; i < blocks; i++) {
        num k = roll(&d) >> 29;
        if (k == 0) bput(&doc, "###", 1 + (roll(&d) >> 30) % 3), bch(&doc, ' ');
        else if (k < 4) blit(&doc, "- ");
        if (k == 5) {
            for (num c = 2 + (roll(&d) >> 31); c--;) blit(&doc, "| "), phrase(&doc, &d);
            bch(&doc, '|');
        } else if (k != 4) phrase(&doc, &d);
        bch(&doc, '\n');
    }
    bput(&doc, "\n", 2);
    Buf out = bnew(doc.len * 2 + 64);
    const char *in = "";
    for (const char *l = doc.at, *e; (e = strchr(l, '\n')); l = e + 1) {
        const char *ar = *l == '-' ? "ul" : *l == '|' ? "table" : "";
        if (strcmp(ar, in) != 0) {
            if (*in) tag(&out, "</", in), bch(&out, '\n');
            if (*ar) tag(&out, "<", ar), bch(&out, '\n');
            in = ar;
        }
        if (l == e) continue;
        if (*l == '-') elem(&out, "li", l + 2, e);
        else if (*l == '|') {
            blit(&out, "<tr>");
            for (const char *s = l + 1, *bar; (bar = memchr(s, '|', (size_t)(e - s))); s = bar + 1) elem(&out, "td", s, bar);
            blit(&out, "</tr>");
        } else if (*l == '#') {
            static const char *const h[] = {"", "h1", "h2", "h3"};
            num n = (num)strspn(l, "#");
            elem(&out, h[n], l + n + 1, e);
        } else elem(&out, "p", l, e);
        bch(&out, '\n');
    }
    num ans = fnv(out.at, out.len);
    drop(doc.at), drop(out.at);
    return ans;
}

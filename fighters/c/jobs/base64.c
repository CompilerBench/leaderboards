#include "kit.h"

static const char tab[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

num base64(num d, num n, num) {
    byte *in = need(n + 3), *out = need(n + 4);
    char *txt = need(n * 2 + 8);
    for (num i = 0; i < n; i++) in[i] = roll(&d) >> 24;
    in[n] = in[n + 1] = 0;
    num o = 0, k = 0;
    for (num i = 0; i < n; i += 3) {
        num v = (num)in[i] << 16 | in[i + 1] << 8 | in[i + 2];
        for (int s = 18; s >= 0; s -= 6) txt[o++] = tab[v >> s & 63];
    }
    if (n % 3) txt[o - 1] = '=';
    if (n % 3 == 1) txt[o - 2] = '=';
    for (num i = 0; i < o; i += 4) {
        num v = 0;
        for (int j = 0; j < 4; j++) { str p = strchr(tab, txt[i + j]); v = v << 6 | (p ? p - tab : 0); }
        for (int s = 16; s >= 0; s -= 8) out[k++] = v >> s;
    }
    if (o) k -= (txt[o - 1] == '=') + (txt[o - 2] == '=');
    num ans = k == n && !memcmp(in, out, n) ? hash(txt, o) : 0;
    return drop(in), drop(txt), drop(out), ans;
}

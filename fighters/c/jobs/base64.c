#include "kit.h"

static const char b64[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

num base64(num dice, num n, num u) {
    (void)u;
    byte *data = need(n + 1), *back = need(n + 4), dec[256] = {0};
    char *text = need((n + 2) / 3 * 4 + 1);
    for (num i = 0; i < n; i++) data[i] = (byte)(roll(&dice) >> 24);
    num o = 0, d = 0;
    for (num i = 0; i < n; i += 3) {
        num v = (num)data[i] << 16 | (i + 1 < n ? (num)data[i + 1] << 8 : 0) | (i + 2 < n ? data[i + 2] : 0);
        text[o++] = b64[v >> 18 & 63], text[o++] = b64[v >> 12 & 63];
        text[o++] = i + 1 < n ? b64[v >> 6 & 63] : '=', text[o++] = i + 2 < n ? b64[v & 63] : '=';
    }
    for (byte i = 0; i < 64; i++) dec[(byte)b64[i]] = i;
    for (num i = 0; i < o; i += 4) {
        num v = (num)dec[(byte)text[i]] << 18 | (num)dec[(byte)text[i + 1]] << 12
              | (num)dec[(byte)text[i + 2]] << 6 | dec[(byte)text[i + 3]];
        back[d++] = (byte)(v >> 16);
        if (text[i + 2] != '=') back[d++] = (byte)(v >> 8);
        if (text[i + 3] != '=') back[d++] = (byte)v;
    }
    num ans = d == n && !memcmp(data, back, n) ? fnv(text, o) : 0;
    drop(data), drop(text), drop(back);
    return ans;
}

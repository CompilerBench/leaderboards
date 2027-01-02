#include "kit.h"

num squeeze(num d, num n, num) {
    byte *data = need(n + 8), *pk = zeros(n + 16, 1), *out = pk;
    num cnt[16] = {0}, cb[32] = {0}, cl[32] = {0}, hi = 0;
    for (num i = 0; i < n; i++) { num a = roll(&d); byte b = (a & roll(&d)) >> 28; data[i] = b, cnt[b]++; }
    ulong w[32] = {0}, hold = 0, l, r;
    for (num i = 0; i < 16; i++) if (cnt[i]) w[i] = (ulong)cnt[i] << 5 | i;
    int par[32] = {0}, top = 16;
    for (; top < 31; top++) {
        take(w, top, &l), take(w, top, &r);
        if (!r) break;
        par[l & 31] = top * 2, par[r & 31] = top * 2 + 1, w[top] = ((l >> 5) + (r >> 5)) << 5 | top;
    }
    for (int k = top - 1; k >= 0; k--)
        if (par[k]) {
            num p = par[k] >> 1;
            cb[k] = cb[p] << 1 | (par[k] & 1), cl[k] = cl[p] + 1;
            if (k < 16 && cl[k] > hi) hi = cl[k];
        }
    num held = 0, i = 0, bit = 0, sh = 64 - hi, bad = 0;
    for (; i < n;) {
        for (num m = n - i < 3 ? n - i : 3; m--; i++) { num c = data[i]; hold = hold << cl[c] | cb[c], held += cl[c]; }
        ulong v = __builtin_bswap64(hold << (64 - held));
        memcpy(out, &v, 8), out += held >> 3, held &= 7;
    }
    num bits = (out - pk) * 8 + held;
    ushort *lut = zeros(1u << hi, 2);
    for (num k = 0; k < 16; k++)
        if (cl[k]) for (num s = hi - cl[k], j = cb[k] << s, e = (cb[k] + 1) << s; j < e; j++) lut[j] = cl[k] << 8 | k;
    const byte *in = pk;
    for (i = 0; i < n;) {
        ulong v;
        memcpy(&v, in, 8), v = __builtin_bswap64(v) << bit;
        for (num m = n - i < 3 ? n - i : 3; m--; i++) {
            ushort e = lut[v >> sh];
            num b = e >> 8;
            bad |= (byte)e ^ data[i], v <<= b, bit += b;
        }
        in += bit >> 3, bit &= 7;
    }
    num ans = !bad ? hash(pk, (bits + 7) / 8) ^ bits : 0;
    return drop(lut), drop(pk), drop(data), ans;
}

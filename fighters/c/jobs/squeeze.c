#include "kit.h"

num squeeze(num d, num n, num) {
    byte *data = need(n + 4), *pk = zeros(n + 16, 1), *out = pk;
    ulong w[32] = {0}, hold = 0, l, r;
    for (num i = 0; i < n; i++) { num a = roll(&d); byte b = (a & roll(&d)) >> 28; data[i] = b, w[b] = (w[b] | b) + 32; }
    int par[32] = {0}, top = 16;
    for (; top < 31; top++) {
        take(w, top, &l), take(w, top, &r);
        if (!r) break;
        par[l & 31] = top * 2, par[r & 31] = top * 2 + 1, w[top] = ((l >> 5) + (r >> 5)) << 5 | top;
    }
    num cb[32] = {0}, cl[32] = {0}, hi = 0, held = 0;
    for (int k = top - 1; k >= 0; k--)
        if (par[k]) {
            num p = par[k] >> 1;
            cb[k] = cb[p] << 1 | (par[k] & 1), cl[k] = cl[p] + 1;
            if (k < 16 && cl[k] > hi) hi = cl[k];
        }
    for (num i = 0; i < n; i++) {
        num c = data[i];
        hold = hold << cl[c] | cb[c], held += cl[c];
        if (held >= 32) { num v = __builtin_bswap32(hold >> (held -= 32)); memcpy(out, &v, 4), out += 4; }
    }
    num bits = (out - pk) * 8 + held, size = 1u << hi, mask = size - 1, at = 0, ok = 1;
    while (held >= 8) *out++ = hold >> (held -= 8);
    if (held) *out++ = hold << (8 - held);
    ushort *lut = zeros(size, 2);
    for (num i = 0; i < 16; i++)
        if (cl[i]) for (num s = hi - cl[i], k = cb[i] << s, e = (cb[i] + 1) << s; k < e; k++) lut[k] = cl[i] << 8 | i;
    hold = held = 0;
    for (num i = 0; i < n; i++) {
        if (held < 32) { num v; memcpy(&v, pk + at, 4); hold = hold << 32 | __builtin_bswap32(v), held += 32, at += 4; }
        ushort e = lut[(hold >> (held - hi)) & mask];
        if ((byte)e != data[i]) { ok = 0; break; }
        held -= e >> 8;
    }
    num ans = ok ? hash(pk, (bits + 7) / 8) ^ bits : 0;
    return drop(lut), drop(pk), drop(data), ans;
}

#include "kit.h"

num squeeze(num d, num n, num u) {
    (void)u;
    byte *data = need(n + 4), *pk = zeros(n + 16, 1), *out = pk;
    ulong w[512] = {0}, hold = 0;
    for (num i = 0; i < n; i++) { num a = roll(&d); byte b = (byte)((a & roll(&d)) >> 28); data[i] = b, w[b] = (w[b] | b) + 512; }
    int par[512] = {0}, top = 256;
    for (; top < 511; top++) {
        ulong l = take(w, (num)top), r = take(w, (num)top);
        if (!r) break;
        par[l & 511] = top * 2, par[r & 511] = top * 2 + 1, w[top] = ((l >> 9) + (r >> 9)) << 9 | (ulong)top;
    }
    num cb[512] = {0}, cl[512] = {0}, hi = 0, held = 0;
    for (int k = top - 1; k >= 0; k--)
        if (par[k]) {
            num p = (num)(par[k] >> 1);
            cb[k] = cb[p] << 1 | (num)(par[k] & 1), cl[k] = cl[p] + 1;
            if (k < 256 && cl[k] > hi) hi = cl[k];
        }
    for (num i = 0; i < n; i++) {
        byte c = data[i];
        hold = hold << cl[c] | cb[c], held += cl[c];
        if (held >= 32) { num v = __builtin_bswap32((num)(hold >> (held -= 32))); memcpy(out, &v, 4), out += 4; }
    }
    num bits = (num)((out - pk) * 8 + held), tsz = 1u << hi, mask = tsz - 1, at = 0, ok = 1;
    while (held >= 8) *out++ = (byte)(hold >> (held -= 8));
    if (held) *out++ = (byte)(hold << (8 - held));
    ushort *dec = zeros(tsz, 2);
    for (num i = 0; i < 256; i++)
        if (cl[i]) for (num s = hi - cl[i], k = cb[i] << s, e = (cb[i] + 1) << s; k < e; k++) dec[k] = (ushort)(cl[i] << 8 | i);
    hold = held = 0;
    for (num i = 0; i < n; i++) {
        if (held < 32) { num v; memcpy(&v, pk + at, 4); hold = hold << 32 | __builtin_bswap32(v), held += 32, at += 4; }
        ushort e = dec[(hold >> (held - hi)) & mask];
        if ((byte)e != data[i]) { ok = 0; break; }
        held -= e >> 8;
    }
    num ans = ok ? fnv(pk, (bits + 7) / 8) ^ bits : 0;
    drop(dec), drop(pk), drop(data);
    return ans;
}

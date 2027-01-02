#include <sha256.h>
#include "kit.h"

static void sha(const void *p, num n, byte h[32]) {
    SHA2_CTX c;
    SHA256Init(&c), SHA256Update(&c, p, n), SHA256Final(h, &c);
}

num digest(num d, num n, num rounds) {
    byte *data = need(n + 1), h[32];
    bytes(d, data, n);
    sha(data, n, h);
    while (rounds--) sha(h, 32, h);
    return drop(data), (num)h[0] << 24 | h[1] << 16 | h[2] << 8 | h[3];
}

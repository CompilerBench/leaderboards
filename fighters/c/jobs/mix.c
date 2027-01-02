#include "kit.h"

num mix(num x, num steps, num b) {
    (void)b;
    for (num i = 0; i < steps; i++) {
        x = (x ^ (x >> 13)) * 1597334677;
        x = (x ^ (x >> 15)) + (i ^ 2654435761);
    }
    return x;
}

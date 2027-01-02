#include "test.h"

void test_sieve(void) {
    assert(sieve(1, 1000, 0) == 0x0e64703du);
    assert(sieve(9, 1000, 0) == 0xbe299b54u);
    assert(sieve(2026, 1000, 0) == 0x6be20e43u);
}

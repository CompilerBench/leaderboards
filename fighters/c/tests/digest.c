#include "test.h"

void test_digest(void) {
    assert(digest(1, 100, 3) == 0x096af1d8u);
    assert(digest(9, 100, 3) == 0x26031f4cu);
    assert(digest(2026, 100, 3) == 0xe3742221u);
}

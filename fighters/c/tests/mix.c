#include "test.h"

void test_mix(void) {
    assert(mix(1, 50, 0) == 0x18d7f22cu);
    assert(mix(9, 50, 0) == 0xa3033a3cu);
    assert(mix(2026, 50, 0) == 0x8ba33c0du);
}

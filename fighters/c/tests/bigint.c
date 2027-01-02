#include "test.h"

void test_bigint(void) {
    assert(bigint(1, 5, 2) == 0xb8b10f3du);
    assert(bigint(9, 5, 2) == 0x0821646cu);
    assert(bigint(2026, 5, 2) == 0x9079bbb2u);
}

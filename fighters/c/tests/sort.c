#include "test.h"

void test_sort(void) {
    assert(sort(1, 100, 0) == 0x4469fb69u);
    assert(sort(9, 100, 0) == 0xf1ab87d8u);
    assert(sort(2026, 100, 0) == 0xd0eca2f6u);
}

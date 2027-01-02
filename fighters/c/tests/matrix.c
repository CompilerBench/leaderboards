#include "test.h"

void test_matrix(void) {
    assert(matrix(1, 8, 0) == 0x1937b450u);
    assert(matrix(9, 8, 0) == 0x3716b440u);
    assert(matrix(2026, 8, 0) == 0x26c7cb53u);
}

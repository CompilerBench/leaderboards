#include "test.h"

void test_route(void) {
    assert(route(1, 50, 0) == 0x0121baa8u);
    assert(route(9, 50, 0) == 0x40d3c8e8u);
    assert(route(2026, 50, 0) == 0x5f766293u);
}

#include "test.h"

void test_nbody(void) {
    assert(abs((int)(nbody(1, 10, 0) - 0x00347cb1u)) <= 1);
    assert(abs((int)(nbody(9, 10, 0) - 0x0034cda5u)) <= 1);
    assert(abs((int)(nbody(2026, 10, 0) - 0x0037d10cu)) <= 1);
}

#include "test.h"

void test_life(void) {
    assert(life(1, 16, 4) == 0x63ecb126u);
    assert(life(9, 16, 4) == 0x0d6b5febu);
    assert(life(2026, 16, 4) == 0xcf00c721u);
}

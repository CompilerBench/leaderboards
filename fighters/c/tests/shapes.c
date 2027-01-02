#include "test.h"

void test_shapes(void) {
    assert(shapes(1, 2000, 0) == 0xe1c9c808u);
    assert(shapes(9, 2000, 0) == 0xf7de4a34u);
    assert(shapes(2026, 2000, 0) == 0x76c67dffu);
}

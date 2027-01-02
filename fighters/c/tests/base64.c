#include "test.h"

void test_base64(void) {
    assert(base64(1, 100, 0) == 0x591991d7u);
    assert(base64(9, 100, 0) == 0xf282c169u);
    assert(base64(2026, 100, 0) == 0x0cf7e580u);
}

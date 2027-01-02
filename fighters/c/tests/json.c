#include "test.h"

void test_json(void) {
    assert(json(1, 20, 0) == 0xf791ede3u);
    assert(json(9, 20, 0) == 0x3b2fa895u);
    assert(json(2026, 20, 0) == 0x23ed4cbau);
}

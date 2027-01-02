#include "test.h"

void test_squeeze(void) {
    assert(squeeze(1, 200, 0) == 0x49bb9b88u);
    assert(squeeze(9, 200, 0) == 0x5bc7375au);
    assert(squeeze(2026, 200, 0) == 0x42df79bau);
}

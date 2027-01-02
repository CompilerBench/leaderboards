#include "test.h"

void test_lru(void) {
    assert(lru(1, 10, 200) == 0xf352ff62u);
    assert(lru(9, 10, 200) == 0x8b90ff8eu);
    assert(lru(2026, 10, 200) == 0x72c6d165u);
}

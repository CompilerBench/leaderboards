#include "test.h"

void test_words(void) {
    assert(words(1, 100, 0) == 0x2cf3dbbau);
    assert(words(9, 100, 0) == 0xb3284208u);
    assert(words(2026, 100, 0) == 0xd96834a6u);
}

#include "test.h"

void test_regex(void) {
    assert(regex(1, 50, 0) == 0x87205c18u);
    assert(regex(9, 50, 0) == 0x6b5d1a4eu);
    assert(regex(2026, 50, 0) == 0x09eb6b7fu);
}

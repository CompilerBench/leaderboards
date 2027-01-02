#include "test.h"

void test_parse(void) {
    assert(parse(1, 50, 2) == 0x918887bdu);
    assert(parse(9, 50, 2) == 0x2f8d9551u);
    assert(parse(2026, 50, 2) == 0x8cbe556fu);
}

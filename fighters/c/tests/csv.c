#include "test.h"

void test_csv(void) {
    assert(csv(1, 20, 0) == 0x1ab336bbu);
    assert(csv(9, 20, 0) == 0x0bbafe57u);
    assert(csv(2026, 20, 0) == 0x17b9509du);
}

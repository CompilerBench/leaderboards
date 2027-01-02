#include "test.h"

void test_markdown(void) {
    assert(markdown(1, 40, 0) == 0xadd0e289u);
    assert(markdown(9, 40, 0) == 0xcea4829bu);
    assert(markdown(2026, 40, 0) == 0x2030048cu);
}

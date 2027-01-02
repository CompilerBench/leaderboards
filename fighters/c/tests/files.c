#include "test.h"

void test_files(void) {
    assert(files(1, 20, 0) == 0x8540c784u);
    assert(files(9, 20, 0) == 0x49280aa7u);
    assert(files(2026, 20, 0) == 0xf8275eeeu);
}

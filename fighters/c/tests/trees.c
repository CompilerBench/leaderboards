#include "test.h"

void test_trees(void) {
    assert(trees(1, 4, 2) == 0x1675ebf7u);
    assert(trees(9, 4, 2) == 0x176ad8afu);
    assert(trees(2026, 4, 2) == 0xa72148fcu);
}

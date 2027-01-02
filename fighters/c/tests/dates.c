#include "test.h"

void test_dates(void) {
    assert(dates(1, 20, 0) == 0xcf77366du);
    assert(dates(9, 20, 0) == 0x10e41e19u);
    assert(dates(2026, 20, 0) == 0x02a64521u);
}

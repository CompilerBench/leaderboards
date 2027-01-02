#include "test.h"

void test_snapshots(void) {
    assert(snapshots(1, 50, 0) == 0xe171b969u);
    assert(snapshots(9, 50, 0) == 0x099ec980u);
    assert(snapshots(2026, 50, 0) == 0x1c7081bdu);
}

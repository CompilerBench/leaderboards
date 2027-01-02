#include "test.h"

void test_vm(void) {
    assert(vm(1, 50, 0) == 0xdda98940u);
    assert(vm(9, 50, 0) == 0x7d1037e7u);
    assert(vm(2026, 50, 0) == 0x65ab6881u);
}

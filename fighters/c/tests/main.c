/* One test per job. A wrong answer stops the program. */
#include <stdio.h>
#include "../jobs/kit.h"

#define D(x) void test_##x(void);
JOBS(D)
#undef D

int main(void) {
#define R(x) test_##x();
    JOBS(R)
#undef R
    puts("24 tests passed");
    return 0;
}

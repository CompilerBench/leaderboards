#include <time.h>
#include "kit.h"

num dates(num dice, num n, num u) {
    (void)u;
    num total = 0;
    while (n--) {
        time_t start = (time_t)(roll(&dice) % 40000) * 86400;
        struct tm day = {0}, back = {0};
        char text[16];
        gmtime_r(&start, &day);
        num len = (num)strftime(text, sizeof text, "%Y-%m-%d %u", &day);
        if (!strptime(text, "%Y-%m-%d", &back) || timegm(&back) != start) return 0;
        total = fold(total, fnv(text, len));
    }
    return total;
}

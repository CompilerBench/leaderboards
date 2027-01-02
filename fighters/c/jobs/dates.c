#include <time.h>
#include "kit.h"

num dates(num d, num n, num) {
    num total = 0;
    while (n--) {
        time_t t = (time_t)(roll(&d) % 40000) * 86400;
        struct tm a = {0}, b = {0};
        char s[16];
        gmtime_r(&t, &a);
        num len = strftime(s, sizeof s, "%Y-%m-%d %u", &a);
        if (!strptime(s, "%Y-%m-%d", &b) || timegm(&b) != t) return 0;
        total = fold(total, hash(s, len));
    }
    return total;
}

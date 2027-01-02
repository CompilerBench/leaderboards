#include <unistd.h>
#include "jobs/kit.h"

#define J(x) {#x, x},
static const struct { str name; Job *run; } jobs[] = {JOBS(J)};
#undef J

#ifdef ARENA_TEST
void run_tests(void);
int main(int c, char **v) {
    if (c > 1 && !strcmp(v[1], "--test")) return run_tests(), 0;
#else
int main(void) {
#endif
    char b[4096] = {0}, o[9];
    size_t n = 0, p = 0;
    for (;;) {
        char *e = memchr(b + p, '\n', n - p);
        if (!e) {
            memmove(b, b + p, n -= p), p = 0;
            ssize_t r = read(0, b + n, sizeof b - n);
            if (r <= 0) break;
            n += r;
            continue;
        }
        char *s = b + p, *q = s;
        p = e - b + 1, *e = 0;
        while (*q && *q != ' ') q++;
        num a[3] = {0}, k = 0;
        if (*q) for (*q++ = 0; *q && k < 3; k++) a[k] = strtoul(q, &q, 10);
        for (int i = 0; i < 24; i++)
            if (!strcmp(jobs[i].name, s)) {
                num r = jobs[i].run(a[0], a[1], a[2]);
                for (int j = 8; j--; r >>= 4) o[j] = (r & 15) + ((r & 15) < 10 ? 48 : 87);
                o[8] = '\n';
                if (write(1, o, 9) != 9) return 1;
                goto ok;
            }
        return 2;
    ok:;
    }
    return 0;
}

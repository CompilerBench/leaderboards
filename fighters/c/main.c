#include <stdio.h>
#include "jobs/kit.h"

#define J(x) {#x, x}
static const struct { str name; Job *run; } jobs[] = {
    J(base64), J(bigint), J(csv), J(dates), J(digest), J(files), J(json), J(life),
    J(lru), J(markdown), J(matrix), J(mix), J(nbody), J(parse), J(regex), J(route),
    J(shapes), J(sieve), J(snapshots), J(sort), J(squeeze), J(trees), J(vm), J(words),
};
#undef J

#ifdef ARENA_TEST
void run_tests(void);
int main(int argc, char **argv) {
    if (argc > 1 && !strcmp(argv[1], "--test")) return run_tests(), 0;
#else
int main(void) {
#endif
    char line[128], name[16];
    while (fgets(line, sizeof line, stdin)) {
        num a = 0, b = 0, c = 0;
        if (sscanf(line, "%15s%u%u%u", name, &a, &b, &c) < 1) return 2;
        for (int i = 0; i < 24; i++)
            if (!strcmp(jobs[i].name, name)) { printf("%08x\n", jobs[i].run(a, b, c)), fflush(stdout); goto ok; }
        return 2;
    ok:;
    }
    return 0;
}

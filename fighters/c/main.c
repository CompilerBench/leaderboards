#include <stdio.h>
#include <stdlib.h>
#include "jobs/kit.h"

#define J(x) {#x, x}
static const struct { const char *name; Job *run; } jobs[] = {
    J(base64), J(bigint), J(csv), J(dates), J(digest), J(files), J(json), J(life),
    J(lru), J(markdown), J(matrix), J(mix), J(nbody), J(parse), J(regex), J(route),
    J(shapes), J(sieve), J(snapshots), J(sort), J(squeeze), J(trees), J(vm), J(words),
};
#undef J
#ifdef ARENA_TEST
void run_tests(void);
#endif

int main(int argc, char **argv) {
#ifdef ARENA_TEST
    if (argc > 1 && !strcmp(argv[1], "--test")) return run_tests(), 0;
#else
    (void)argc, (void)argv;
#endif
    char line[128], name[16];
    while (fgets(line, sizeof line, stdin)) {
        int u;
        if (sscanf(line, "%15s%n", name, &u) != 1) return 2;
        char *at = line + u;
        num n[3];
        for (int i = 0; i < 3; i++) n[i] = (num)strtoul(at, &at, 10);
        for (int i = 0; i < 24; i++)
            if (!strcmp(jobs[i].name, name)) { printf("%08x\n", jobs[i].run(n[0], n[1], n[2])), fflush(stdout); goto ok; }
        return 2;
    ok:;
    }
    return 0;
}

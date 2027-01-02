/* One test per job. A wrong answer stops the program. */
#include <stdio.h>

#ifdef ARENA_UNITY
#include "../jobs/kit.c"
#include "../jobs/base64.c"
#include "../jobs/bigint.c"
#include "../jobs/csv.c"
#include "../jobs/dates.c"
#include "../jobs/digest.c"
#include "../jobs/files.c"
#include "../jobs/json.c"
#include "../jobs/life.c"
#include "../jobs/lru.c"
#include "../jobs/markdown.c"
#include "../jobs/matrix.c"
#include "../jobs/mix.c"
#include "../jobs/nbody.c"
#include "../jobs/parse.c"
#include "../jobs/regex.c"
#include "../jobs/route.c"
#include "../jobs/shapes.c"
#include "../jobs/sieve.c"
#include "../jobs/snapshots.c"
#include "../jobs/sort.c"
#include "../jobs/squeeze.c"
#include "../jobs/trees.c"
#include "../jobs/vm.c"
#include "../jobs/words.c"
#include "../main.c"
#endif

#ifdef ARENA_TEST
#include "base64.c"
#include "bigint.c"
#include "csv.c"
#include "dates.c"
#include "digest.c"
#include "files.c"
#include "json.c"
#include "life.c"
#include "lru.c"
#include "markdown.c"
#include "matrix.c"
#include "mix.c"
#include "nbody.c"
#include "parse.c"
#include "regex.c"
#include "route.c"
#include "shapes.c"
#include "sieve.c"
#include "snapshots.c"
#include "sort.c"
#include "squeeze.c"
#include "trees.c"
#include "vm.c"
#include "words.c"
#else
void test_base64(void);
void test_bigint(void);
void test_csv(void);
void test_dates(void);
void test_digest(void);
void test_files(void);
void test_json(void);
void test_life(void);
void test_lru(void);
void test_markdown(void);
void test_matrix(void);
void test_mix(void);
void test_nbody(void);
void test_parse(void);
void test_regex(void);
void test_route(void);
void test_shapes(void);
void test_sieve(void);
void test_snapshots(void);
void test_sort(void);
void test_squeeze(void);
void test_trees(void);
void test_vm(void);
void test_words(void);
#endif

void run_tests(void) {
    test_base64();
    test_bigint();
    test_csv();
    test_dates();
    test_digest();
    test_files();
    test_json();
    test_life();
    test_lru();
    test_markdown();
    test_matrix();
    test_mix();
    test_nbody();
    test_parse();
    test_regex();
    test_route();
    test_shapes();
    test_sieve();
    test_snapshots();
    test_sort();
    test_squeeze();
    test_trees();
    test_vm();
    test_words();
    puts("24 tests passed");
}

#ifndef ARENA_TEST
int main(void) {
    run_tests();
    return 0;
}
#endif

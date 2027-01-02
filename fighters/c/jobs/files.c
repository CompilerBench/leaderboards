#include <stdio.h>
#include "kit.h"

num files(num d, num n, num) {
    str path = "chore.txt";
    char line[16];
    num total = 0;
    FILE *f = fopen(path, "w");
    if (!f) return 0;
    while (n--) word(&d, line), fprintf(f, "%s\n", line);
    fclose(f);
    f = fopen(path, "r");
    if (!f) return 0;
    while (fgets(line, sizeof line, f)) total = fold(total, hash(line, strcspn(line, "\n")));
    return fclose(f), remove(path), total;
}

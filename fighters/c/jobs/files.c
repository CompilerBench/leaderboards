#include <stdio.h>
#include "kit.h"

num files(num dice, num n, num u) {
    (void)u;
    static const char path[] = "chore.txt";
    char line[16];
    num total = 0;
    FILE *file = fopen(path, "w");
    if (!file) return 0;
    while (n--) word(&dice, line), fprintf(file, "%s\n", line);
    fclose(file);
    file = fopen(path, "r");
    if (!file) return 0;
    while (fgets(line, sizeof line, file)) total = fold(total, fnv(line, (num)strcspn(line, "\n")));
    fclose(file);
    remove(path);
    return total;
}

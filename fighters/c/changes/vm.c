#include <stdio.h>
#include <stdlib.h>
#include "kit.h"

static const char prog[] =
    "get 0 push 1664525 mul push 1013904223 add set 0 "
    "get 0 push 13 shr push 255 and set 2 "
    "get 2 load get 0 xor push 5 rot get 2 store "
    "get 1 get 2 load add set 1 "
    "get 3 push 4294967295 add set 3 "
    "get 3 jump 0 halt ";

typedef struct { void *fn; num arg; } Step;

num vm(num seed, num loops, num u) {
    (void)u;
    static const char *const names[] = {"halt", "push", "get", "set", "load", "jump", "store", "add", "mul", "xor", "and", "shr", "rot"};
    static void *const tab[] = {&&H, &&P, &&G, &&S, &&L, &&J, &&ST, &&A, &&M, &&X, &&AN, &&SH, &&R};
    Step code[64], *out = code;
    char tok[16], *end;
    int used, nops = sizeof names / sizeof *names;
    for (const char *t = prog; sscanf(t, "%15s%n", tok, &used) == 1; t = end) {
        int op = nops - 1;
        while (op && strcmp(names[op], tok) != 0) op--;
        *out++ = (Step){tab[op], (num)strtoul(t + used, &end, 10)};
    }
    num slots[4] = {seed, 0, 0, loops}, mem[256] = {0}, stk[64] = {0}, top = 0;
    const Step *at = code;
#define GO do { goto *(at++)->fn; } while (0)
    GO;
P: stk[top++] = at[-1].arg; GO;
G: stk[top++] = slots[at[-1].arg]; GO;
S: slots[at[-1].arg] = stk[--top]; GO;
L: stk[top - 1] = mem[stk[top - 1]]; GO;
ST: top -= 2, mem[stk[top + 1]] = stk[top]; GO;
A: top--, stk[top - 1] += stk[top]; GO;
M: top--, stk[top - 1] *= stk[top]; GO;
X: top--, stk[top - 1] ^= stk[top]; GO;
AN: top--, stk[top - 1] &= stk[top]; GO;
SH: top--, stk[top - 1] >>= stk[top]; GO;
R: top--, stk[top - 1] = stk[top - 1] << stk[top] | stk[top - 1] >> (32 - stk[top]); GO;
J: if (stk[--top]) at = code + at[-1].arg; GO;
H: return slots[1];
#undef GO
}

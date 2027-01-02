#include <stdio.h>
#include "kit.h"

static const char prog[] =
    "get 0 push 1664525 mul push 1013904223 add set 0 "
    "get 0 push 13 shr push 255 and set 2 "
    "get 2 load get 0 xor push 5 rot get 2 store "
    "get 1 get 2 load add set 1 "
    "get 3 push 4294967295 add set 3 "
    "get 3 jump 0 halt ";

typedef struct { void *fn; num arg; } Step;

num vm(num seed, num loops, num) {
    static const str names[] = {"halt", "push", "get", "set", "load", "jump", "store", "add", "mul", "xor", "and", "shr", "rot"};
    static void *const tab[] = {&&H, &&P, &&G, &&S, &&L, &&J, &&ST, &&A, &&M, &&X, &&AN, &&SH, &&R};
    Step code[64], *out = code;
    char tok[16], *end;
    int u, n = sizeof names / sizeof *names;
    for (str t = prog; sscanf(t, "%15s%n", tok, &u) == 1; t = end) {
        int op = n - 1;
        while (op && strcmp(names[op], tok) != 0) op--;
        *out++ = (Step){tab[op], strtoul(t + u, &end, 10)};
    }
    num slots[4] = {seed, 0, 0, loops}, mem[256] = {0}, stk[64] = {0}, *sp = stk, tos = 0;
    const Step *at = code;
#define GO do { goto *(at++)->fn; } while (0)
    GO;
P: *++sp = tos, tos = at[-1].arg; GO;
G: *++sp = tos, tos = slots[at[-1].arg]; GO;
S: slots[at[-1].arg] = tos, tos = *sp--; GO;
L: tos = mem[tos]; GO;
ST: mem[tos] = *sp--, tos = *sp--; GO;
A: tos += *sp--; GO;
M: tos *= *sp--; GO;
X: tos ^= *sp--; GO;
AN: tos &= *sp--; GO;
SH: tos = *sp-- >> tos; GO;
R: tos = *sp << tos | *sp >> (32 - tos), sp--; GO;
J: { num t = tos; tos = *sp--; if (t) at = code + at[-1].arg; } GO;
H: return slots[1];
#undef GO
}

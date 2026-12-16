"""Deterministic C source and independent benchmark oracles."""
from collections import deque
from functools import lru_cache
from pathlib import Path
import hashlib

MASK = (1 << 32) - 1
LEAVES = 55
GROUPS = 7
UNITS = LEAVES + GROUPS + 2
WORKLOAD = Path(__file__).parent
MIX_STEPS = 8_000_000
GRAPH_SIZE = 1 << 20
GRAPH_ROUNDS = 4
PARSE_COUNT = 350_000

NEGATIVES = {
    "syntax": "int f(void) { return 7 }\n",
    "type": "struct one { int x; }; struct two { int y; };\n"
            "struct one f(struct two x) { return x; }\n",
}

def constant(leaf, k):
    return ((leaf + 13) * 1009 + k * 733) | 1

def project_sources(edit="base"):
    if edit not in {"base", "private", "interface"}:
        raise ValueError("unknown edit")
    names = [f"leaf_{i:02d}" for i in range(LEAVES)]
    groups = [f"group_{i}" for i in range(GROUPS)]
    decls = "".join(f"uint32_t {name}(uint32_t);\n" for name in names + groups)
    files = {"api.h": "#ifndef CB_API_H\n#define CB_API_H\n#include <stdint.h>\n"
             + f"#define API_BIAS {23 if edit == 'interface' else 19}u\n"
             + "uint32_t project(uint32_t);\n" + decls + "#endif\n"}
    files["bench.c"] = (WORKLOAD / "bench.c").read_text()
    header = '#include "api.h"\n'
    for i, name in enumerate(names):
        body = [header + f"uint32_t {name}(uint32_t x) {{",
                f"    x += API_BIAS + {i}u;",
                f"    x += {7 if edit == 'private' and i == 0 else 3}u;"]
        for k in range(28):
            body += [f"    x ^= x >> {k % 11 + 5}u;", f"    x *= {constant(i, k)}u;"]
        body += ["    return x;", "}\n"]
        files[name + ".c"] = "\n".join(body)
    for i, group in enumerate(groups):
        body = [header + f"uint32_t {group}(uint32_t x) {{", "    uint32_t s = 0;"]
        body.extend(f"    s += {names[j]}(x + {j}u);" for j in range(i, LEAVES, GROUPS))
        body += ["    return s;", "}\n"]
        files[group + ".c"] = "\n".join(body)
    calls = "\n".join(f"    s ^= {group}(x + {i}u);" for i, group in enumerate(groups))
    files["common.c"] = header + "uint32_t project(uint32_t x) {\n    uint32_t s = x;\n" + calls + "\n    return s;\n}\n"
    sources = " ".join(sorted(name for name in files if name.endswith(".c")))
    files["Makefile"] = (
        "SOURCES := " + sources + "\n"
        "OBJECTS := $(SOURCES:%.c=%.o)\n"
        ".PHONY: all\n"
        "all: program\n"
        "program: $(OBJECTS)\n"
        "\t$(CC) $(LDFLAGS) $(OBJECTS) -o program\n"
        "%.o: %.c\n"
        "\t$(CC) $(CFLAGS) -MMD -MP -c $< -o $@\n"
        "-include $(OBJECTS:.o=.d)\n"
    )
    return files

def build_source_digest(edit):
    digest = hashlib.sha256()
    for name, contents in sorted(project_sources(edit).items()):
        digest.update(name.encode() + b"\x00" + contents.encode() + b"\x00")
    return digest.hexdigest()

@lru_cache(maxsize=512)
def project_answer(seed, edit):
    bias = 23 if edit == "interface" else 19
    groups = [0] * GROUPS
    for leaf in range(LEAVES):
        g = leaf % GROUPS
        x = (seed + g + leaf * 2 + bias + (7 if edit == "private" and leaf == 0 else 3)) % (1 << 32)
        for k in range(28):
            x = ((x ^ (x >> (k % 11 + 5))) * constant(leaf, k)) & MASK
        groups[g] = (groups[g] + x) & MASK
    for value in groups:
        seed ^= value
    return seed

@lru_cache(maxsize=16)
def runtime_answer(mode, seed, count, rounds=0):
    if mode == "mix":
        x = seed
        for i in range(count):
            x = ((x ^ (x >> 13)) * 1597334677) & MASK
            x = ((x ^ (x >> 15)) + (i ^ 2654435761)) & MASK
        return x
    if mode == "parse":
        # Independent arithmetic oracle: never calls the timed formatting or parser.
        value = 0
        for i in range(count):
            x = seed ^ ((i * 1664525) & MASK)
            reference = (x % 1024) + ((x // 1024) % 1024) * (x // 1048576 % 1024) + (i % 1024)
            value = (value + (reference ^ i)) & MASK
        return value
    if mode != "walk":
        raise ValueError("unknown runtime fixture")
    # Different implementation: unbounded deque, bytearray, integer modulus.
    checksum = seed
    for i in range(rounds):
        first = (seed + i) % count
        queue = deque([first])
        seen = bytearray(count)
        seen[first] = 1
        visited = 0
        while queue:
            node = queue.popleft()
            visited += 1
            checksum = ((checksum ^ node) * 16777619) & MASK
            for edge in ((node + 1) % count, (node * 131 + seed) % count,
                         (node ^ (node // 8) ^ seed) % count):
                if not seen[edge]:
                    seen[edge] = 1
                    queue.append(edge)
        if visited != count:
            raise RuntimeError("reference graph incomplete")
    return checksum

def expected(argv, edit):
    seed = int(argv[1])
    if argv[0] == "project":
        value = project_answer(seed, edit)
    else:
        value = runtime_answer(argv[0], *map(int, argv[1:]))
    return f"{value:08x}\n"

def args_for(scenario, round_no, runs=10):
    fixed_seed = (0xA5D449B3, 0x1192D3C5)[round_no % 2]
    if scenario == "run-mix":
        return ["mix", str(fixed_seed), str(MIX_STEPS)]
    if scenario == "run-graph":
        return ["walk", str(fixed_seed), str(GRAPH_SIZE), str(GRAPH_ROUNDS)]
    if scenario == "run-parse":
        return ["parse", str(fixed_seed), str(PARSE_COUNT)]
    return ["project", str((2701131841 + (round_no * 2654435761)) & MASK)]

def expected_work(argv):
    if argv[0] == "mix" or argv[0] == "parse":
        return int(argv[2])
    if argv[0] == "walk":
        return int(argv[2]) * int(argv[3])
    return 1


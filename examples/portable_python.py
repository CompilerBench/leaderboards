"""Runnable Python starter; implements the public portable semantic contract."""
import sys

def solve(kind, initial, count, repeat=0):
    mask = (1 << 32) - 1
    if kind == "mix":
        acc = initial
        for index in range(count):
            acc ^= acc >> 13
            acc = acc * 1597334677 & mask
            acc ^= acc >> 15
            acc = (acc + (index ^ 2654435761)) & mask
        return acc
    if kind == "walk":
        acc = initial
        for phase in range(repeat):
            start = (initial + phase) & (count - 1)
            queue = [start]
            found = {start}
            for u in queue:
                acc = ((acc ^ u) * 16777619) & mask
                for v in (u + 1, 131*u + initial, u ^ (u >> 3) ^ initial):
                    v &= count - 1
                    if v not in found:
                        found.add(v)
                        queue.append(v)
            if len(found) != count:
                raise ValueError("did not visit all vertices")
        return acc
    if kind == "parse":
        acc = 0
        for i in range(count):
            value = initial ^ (i * 1664525 & mask)
            expr = f"{value & 1023}+{value >> 10 & 1023}*{value >> 20 & 1023}+{i & 1023}"
            subtotal = 0
            for term in expr.split("+"):
                product = 1
                for factor in term.split("*"):
                    product *= int(factor)
                subtotal += product
            acc = (acc + (subtotal ^ i)) & mask
        return acc
    raise ValueError("unknown operation")

if __name__ == "__main__":
    if len(sys.argv) not in (4, 5):
        raise SystemExit(2)
    print(f"{solve(sys.argv[1], *map(int, sys.argv[2:])):08x}")


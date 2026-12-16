// Independent JS implementation for portable semantic admission, not an AOT timing entry.
const [mode, seedText, countText, roundsText] = process.argv.slice(2);
const seed = Number(seedText) >>> 0;
const n = Number(countText);
const checksum = (value) => console.log((value >>> 0).toString(16).padStart(8, "0"));
if (mode === "mix") {
  let value = seed;
  for (let i = 0; i < n; i++) {
    value = Math.imul(value ^ (value >>> 13), 1597334677);
    value = ((value ^ (value >>> 15)) + (i ^ 2654435761)) >>> 0;
  }
  checksum(value);
} else if (mode === "walk") {
  let value = seed;
  const mask = n - 1;
  const queue = new Uint32Array(n);
  const seen = new Uint8Array(n);
  for (let pass = 0; pass < Number(roundsText); pass++) {
    seen.fill(0);
    const start = (seed + pass) & mask;
    queue[0] = start;
    seen[start] = 1;
    let tail = 1;
    for (let head = 0; head < tail; head++) {
      const u = queue[head];
      value = Math.imul(value ^ u, 16777619);
      for (const edge of [(u + 1) & mask, (131 * u + seed) & mask, (u ^ (u >>> 3) ^ seed) & mask]) {
        if (!seen[edge]) {
          seen[edge] = 1;
          queue[tail++] = edge;
        }
      }
    }
    if (tail !== n) process.exit(2);
  }
  checksum(value);
} else if (mode === "parse") {
  let value = 0;
  for (let i = 0; i < n; i++) {
    const x = (seed ^ Math.imul(i, 1664525)) >>> 0;
    const input = [x & 1023, (x >>> 10) & 1023, (x >>> 20) & 1023, i & 1023];
    const expr = input[0] + "+" + input[1] + "*" + input[2] + "+" + input[3];
    const evaluated = expr.split("+").map((a) => a.split("*").map(Number)
      .reduce((l, r) => l * r, 1)).reduce((l, r) => l + r, 0);
    value = (value + (evaluated ^ i)) >>> 0;
  }
  checksum(value);
} else process.exit(2);


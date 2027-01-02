"""One page about one language, for the person who has to say yes. It runs nothing from the folder."""
from __future__ import annotations
import re
import statistics
import subprocess
import unicodedata

from engine import bench, code, look

# Things a benchmark program rarely needs. A hit is a line to read, not a fault.
ODD = (
    ("a web address", r"(?<!xmlns=\")(?<!Location=\")https?://(?!www\.w3\.org/)[^\s\"'<>)]+"),
    ("a network connection", r"(?i)\b(?:socket|urlopen|urllib|http\.client|net/http|net\.Dial|HttpClient|TcpStream|(?<![.\w])fetch\(|XMLHttpRequest|Net::HTTP|libcurl|ws://)"),
    ("starting another program", r"(?i)\b(?:subprocess|os\.system|popen|execve?\(|os/exec|ProcessBuilder|Runtime\.getRuntime|child_process|Command::new|posix_spawn|Open3)\b|\bsystem\("),
    ("running text as code", r"\beval\s*\(|\bnew Function\(|\bexec\s*\(|\binstance_eval\b|\bdlopen\b"),
    ("the clock", r"(?i)\b(?:time\.time|perf_counter|nanoTime|currentTimeMillis|performance\.now|Date\.now|Instant::now|clock_gettime|time\.Now|Process\.clock_gettime|std\.time\.(?:Instant|Timer|\w*[tT]imestamp))"),
    ("the machine's environment", r"(?i)\b(?:getenv|os\.environ|process\.env|System\.getProperty|std::env::var|ENV\[)"),
    ("a pile of numbers", r"(?:\b(?:0x)?[0-9a-fA-F_]{3,}\b[\s,]+){16,}"),
    ("packed data", r"[A-Za-z0-9+/=]{120,}"),
)
MOST_PER_KIND = 5


def cut(text, most=110):
    text = " ".join(text.split()).replace("|", "\\|").replace("`", "'")
    return text if len(text) <= most else text[:most - 1] + "…"


def changed(base):
    done = subprocess.run(["git", "diff", "--name-only", "--no-renames", f"{base}...HEAD"], cwd=bench.ROOT, capture_output=True, text=True, check=False)
    bench.need(done.returncode == 0, f"git doesn't know {base}")
    return done.stdout.splitlines()


def odd(folder, files):
    """Lines worth reading first, by kind."""
    found = {}
    for path in files:
        name = path.relative_to(folder).as_posix()
        try:
            text = path.read_text()
        except UnicodeDecodeError:
            found.setdefault("a file that is not text", []).append((name, 1, ""))
            continue
        for n, line in enumerate(text.splitlines(), 1):
            if any(unicodedata.category(c) == "Cf" for c in line):
                found.setdefault("characters you can't see", []).append((name, n, ascii(line)))
            for kind, pattern in ODD:
                if re.search(pattern, line):
                    found.setdefault(kind, []).append((name, n, line))
    return found


def sheet(lang, base=None):
    """Markdown. It reads the same in a terminal and on a pull request."""
    folder = bench.HOME / lang
    bench.need((folder / "fighter.json").is_file(), f"there is no fighters/{lang}/fighter.json")
    cards = {k: c for k, c in bench.load().items() if c["lang"] == lang}
    looks = look.load()
    its = looks[lang]
    card = next(iter(cards.values()))
    out = [f"# {card['name']}", "", card["url"], "", "## Checked for you", "",
           "- The folder has everything it needs, and `fighter.json` is well formed", "- `look.json` and the logo hold only data, and every name in them exists"]
    if base:
        others = [f for f in changed(base) if not f.startswith(f"fighters/{lang}/") and f != f".github/workflows/lang-{lang}.yml"]
        out.append(f"- **It also changes {len(others)} files outside its folder:** " + ", ".join(f"`{f}`" for f in others[:12]) + (" …" if len(others) > 12 else "") if others
                   else f"- It changes nothing outside `fighters/{lang}/` and its generated workflow")
    lines = {other: code.measure(bench.HOME / other)["lines"] for other in looks}
    rest = [n for other, n in lines.items() if other != lang]
    out += [f"- {lines[lang]} lines of source. The others have {min(rest)} to {max(rest)}, and {statistics.median(rest):.0f} in the middle", "",
            "The fight itself checks every answer.", "", "## Read this", "", "What runs on the machine:", "", "| Skin | Step | Command |", "|---|---|---|"]
    for c in cards.values():
        steps = [("fetch, with a network", c["fetch"]), ("checks", c["dev"]["check"]), ("dev build", c["dev"]["build"]), ("unit tests", c["dev"]["test"]), ("dev run", c["dev"]["run"]), ("release build", c["release"]["build"]), ("release run", c["release"]["run"])]
        out += [f"| {c['skin']} | {step} | `{cut(command, 200)}` |" for step, command in steps if command]
    docker = [line for line in re.sub(r"\\\n\s*", " ", (folder / "Dockerfile").read_text()).splitlines() if re.match(r"(?i)\s*(FROM|RUN|ADD)\b", line)]
    out += ["", "What the `Dockerfile` downloads and runs:", "", *(f"    {line.strip()}" for line in docker), ""]
    files = [*code.sources(folder), *code.changes(folder)]
    found = odd(folder, files)
    if found:
        out += ["Unusual for a benchmark. Each may be fine:", ""]
        for kind, hits in found.items():
            out += [f"- **{kind}**" + (f" ({len(hits)} lines, the first {MOST_PER_KIND})" if len(hits) > MOST_PER_KIND else "")]
            out += [f"  - `{name}:{n}` `{cut(line)}`" for name, n, line in hits[:MOST_PER_KIND]]
    else:
        out += ["A search for networks, other programs, clocks, hidden characters and tables of numbers found nothing."]
    if its["tags"]:
        out += ["", "What it says it is. The list is fixed, and the claim is yours to check:", "", *(f"- {cards[f'{lang}-{kit}' if f'{lang}-{kit}' in cards else lang]['skin']}: {', '.join(t + ' (dev)' * (t in tags.get('dev', ())) for t in tags['tags'])}" for kit, tags in its["tags"].items())]
    out += ["", "## Smile at this", ""]
    if its["moves"]["moves"]:
        out += ["| Move | Named after | The body | The fireworks |", "|---|---|---|---|"]
        out += [f"| {cut(m['name'])} | {cut(m['feature'])} | {cut(m['script'])} | {cut(', then '.join(m['fx']), 200)} |" for m in its["moves"]["moves"].values()]
    said = [(mood, line) for mood, given in its["show"].items() if isinstance(given, list) for line in given]
    out += ["", *(f"- {mood}: \"{line}\"" for mood, line in said)]
    for sides in its["rivals"].values():
        other = next(who for who in sides if who != lang)
        out += ["", f"With {other}:", ""]
        for mine, reply in zip(sides[lang].get("meet", []), sides[other].get("meet", []), strict=True):
            out += [f"- {lang}: \"{mine}\"", f"- {other}: \"{reply}\""]
        out += [f"- {who}, {mood}: \"{line}\"" for who, moods in sides.items() for mood, given in moods.items() if mood != "meet" for line in given]
    missing = [what for what, there in (("a logo", its["logo"]), ("a colour", its["color"]), ("a move", its["moves"]["moves"]), ("a line", said), ("tags", its["tags"])) if not there]
    if missing:
        out += ["", f"Still missing: {', '.join(missing)}. It can fight without, but the tests on a pull request want all five: a logo, a colour, a move, a line and tags."]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"

"""The source of every job, for the language pages. One small script per language, and the page only loads the one somebody opens."""
from __future__ import annotations
from functools import lru_cache
from hashlib import sha256
import json
import re
import sys

from engine import bench, code
from engine.filetypes import SYNTAX

PLAIN, COMMENT, TEXT = range(3)
PROGRAMS = (*bench.JOBS, *bench.CHORES)
# Where a class of the standard library already has the name.
ALSO = {"base64": "base64s", "files": "filelines"}


def program(lang, job):
    """The file that does this job, if it has one of its own."""
    home = bench.HOME / lang
    found = [p for p in code.sources(home) if p.stem.lower() in (job, ALSO.get(job)) and "sig" not in p.relative_to(home).parts]
    return found[0] if len(found) == 1 else None


def pieces(path):
    """The source cut into plain code, comments and texts, by the same rules that count it."""
    comments, texts = SYNTAX.get(path.suffix) or SYNTAX[path.name]
    source, out, at = path.read_text().strip("\n") + "\n", [], 0
    for m in re.finditer(f"(?P<keep>{texts})|{comments}", source, flags=re.S):
        if m.end() == m.start():
            continue
        out += [[PLAIN, source[at:m.start()]], [TEXT if m["keep"] else COMMENT, m[0]]]
        at = m.end()
    return [p for p in [*out, [PLAIN, source[at:]]] if p[1]]


@lru_cache
def counts(lang):
    """{program: tokens}, counted the way Expressiveness counts them. What programs share, such as the main file, is in none of them."""
    files = {job: program(lang, job) for job in PROGRAMS}
    try:
        return {job: len(code.tokens(code.bare(path))) for job, path in files.items() if path}
    except OSError as error:  # the token table comes from the network once
        print(f"{lang}: no tokens per program on its page, because the token table could not be had: {error}", file=sys.stderr)
        return {}


@lru_cache
def scripts():
    """{file name: what is in it}. A script tag also works from disk, where the page can't fetch a file."""
    out = {}
    for lang in sorted({card["lang"] for card in bench.load().values()}):
        files = {job: program(lang, job) for job in PROGRAMS}
        jobs = {job: {"path": str(path.relative_to(bench.HOME / lang)), "code": pieces(path)} for job, path in files.items() if path}
        out[f"{lang}.js"] = f"(window.CompilerBenchCode??={{}})[{json.dumps(lang)}]={json.dumps(jobs, separators=(',', ':'), ensure_ascii=False)}\n"
    return out


def address():
    """Where they are. The star stands for the language, and one hash for all of them."""
    return f"assets/code/*.js?v={sha256(''.join(scripts().values()).encode()).hexdigest()[:10]}"


def write(docs):
    folder = docs / "assets/code"
    folder.mkdir(parents=True, exist_ok=True)
    for name, text in scripts().items():
        (folder / name).write_text(text)

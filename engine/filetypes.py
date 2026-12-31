"""What a comment looks like in each kind of file, and which files are nobody's source.

Adding a kind of file here is not a new rule: it changes nothing for the languages that were there.
`verify` counts every published language again, so a change that does touch one is noticed.
"""
NOT_SOURCE = {"fighter.json", "look.json", "Dockerfile", ".DS_Store", "Cargo.lock", "Package.resolved", "package-lock.json", "caps.lock.cirru", "pion.lock"}
OUTPUTS = {"build", "target", "zig-out", ".zig-cache", "node_modules", "lib", "testlib", "__pycache__", ".mypy_cache", ".calcit", "changes", "broken"}

SLASHES = r"//[^\n]*|/\*.*?\*/"
QUOTED = r'"(?:\\.|[^"\\\n])*"'
LETTER = r"'(?:\\[^\n]|\\u\{?[0-9A-Fa-f]+\}?|[^'\\\n])'"        # one character only, so 'a in Rust is left alone
TEXTS = r"'(?:\\.|[^'\\\n])*'"
PATTERN = r"(?<=[(,=:\[!&|?{};])\s*/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/"
HASH = r"\#[^\n]*"
UNTYPED = r"\#(?!:|\s*@)[^\n]*"  # a comment that holds types for the checker is source, not a comment
# suffix or file name: (comments, things that may hold a comment sign)
SYNTAX = {
    **{end: (SLASHES, rf"{QUOTED}|{LETTER}|`[^`]*`") for end in (".c", ".h", ".go", ".java", ".rs", ".swift", ".mod", ".s", ".sdr", ".pion")},
    ".zig": (SLASHES, rf"{QUOTED}|{LETTER}|\\\\[^\n]*"),
    ".ts": (SLASHES, rf"{QUOTED}|{TEXTS}|`(?:\\.|[^`\\])*`|{PATTERN}"),
    ".lade": (rf"\A#![^\n]*|{SLASHES}", rf"{QUOTED}|{TEXTS}|`(?:\\.|[^`\\])*`|{PATTERN}"),
    ".py": (HASH, rf'"""(?:\\.|[^\\])*?"""|{QUOTED}|{TEXTS}'),
    ".rb": (UNTYPED, rf"{QUOTED}|{TEXTS}|{PATTERN}"),
    ".hd": (HASH, rf'"""(?:\\.|[^\\])*?"""|{QUOTED}|{LETTER}'),
    **{end: (HASH, QUOTED) for end in (".toml", ".rbs", ".ini", ".clang-tidy")},
    "Steepfile": (HASH, rf"{QUOTED}|{TEXTS}"),
    "Makefile": (HASH, QUOTED),
    ".xml": (r"<!--.*?-->", QUOTED),
    ".json": (r"(?!)", QUOTED),
    ".cirru": (r"(?!)", QUOTED),
}

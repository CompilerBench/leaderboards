"""What a comment looks like in each kind of file, and which files are nobody's source.

Adding a kind of file here is not a new rule: it changes nothing for the languages that were there.
`verify` counts every published language again, so a change that does touch one is noticed.
"""
NOT_SOURCE = {"fighter.json", "look.json", "Dockerfile", ".DS_Store", "Cargo.lock", "Package.resolved", "package-lock.json", "caps.lock.cirru", "pion.lock", "pubspec.lock", "manifest.toml", "package.lock", "README.md", "prpl.lock"}
OUTPUTS = {"build", "target", "_build", ".mooncakes", ".dart_tool", "zig-out", ".zig-cache", "node_modules", "lib", "testlib", "__pycache__", ".mypy_cache", ".calcit", ".prpl", "changes", "broken"}

SLASHES = r"//[^\n]*|/\*.*?\*/"
QUOTED = r'"(?:\\.|[^"\\\n])*"'
LETTER = r"'(?:\\[^\n]|\\u\{?[0-9A-Fa-f]+\}?|[^'\\\n])'"        # one character only, so 'a in Rust is left alone
TEXTS = r"'(?:\\.|[^'\\\n])*'"
PATTERN = r"(?<=[(,=:\[!&|?{};])\s*/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/"
HASH = r"\#[^\n]*"
UNTYPED = r"\#(?!:|\s*@)[^\n]*"  # a comment that holds types for the checker is source, not a comment
HS_SYMBOL = r"[!#$%&*+./<=>?@\\^|~:-]"  # -- is a comment, but --> and |-- are operators
# suffix or file name: (comments, things that may hold a comment sign)
SYNTAX = {
    **{end: (SLASHES, rf"{QUOTED}|{LETTER}|`[^`]*`") for end in (".boy", ".c", ".h", ".go", ".java", ".rs", ".swift", ".mod", ".sdr", ".pion", ".grace", ".ichor", ".odin", ".zl", ".wyv")},
    **{end: (SLASHES, rf"{QUOTED}|{LETTER}|[#$]\|[^\n]*") for end in (".mbt", ".pkg")},
    ".cs": (SLASHES, rf'""".*?"""|@"[^"]*"|{QUOTED}|{LETTER}'),
    **{end: (SLASHES, rf"{QUOTED}|{TEXTS}|`[^`]*`") for end in (".n", ".x")},
    ".zig": (SLASHES, rf"{QUOTED}|{LETTER}|\\\\[^\n]*"),
    ".blood": (r"//[^\n]*", rf'"""(?:\\.|[^\\])*?"""|r#".*?"#|r"[^"]*"|{QUOTED}|{LETTER}'),
    ".swt": (SLASHES, rf'"""(?:\\.|[^\\])*?"""|r"[^"]*"|#"[^"]*"#|{QUOTED}|{LETTER}'),
    ".ts": (SLASHES, rf"{QUOTED}|{TEXTS}|`(?:\\.|[^`\\])*`|{PATTERN}"),
    ".lade": (rf"\A#![^\n]*|{SLASHES}", rf"{QUOTED}|{TEXTS}|`(?:\\.|[^`\\])*`|{PATTERN}"),
    ".dart": (SLASHES, rf"'''.*?'''|{QUOTED}|{TEXTS}"),
    ".yaml": (HASH, rf"{QUOTED}|{TEXTS}"),
    ".py": (HASH, rf'"""(?:\\.|[^\\])*?"""|{QUOTED}|{TEXTS}'),
    ".rb": (UNTYPED, rf"{QUOTED}|{TEXTS}|{PATTERN}"),
    **{end: (rf"\#\[.*?\]\#|{HASH}", rf'"""(?:[^"]|"(?!""))*"""|{QUOTED}|{LETTER}') for end in (".nim", ".nimble")},
    ".ml": (r"\(\*.*?\*\)", rf"{QUOTED}|{LETTER}|\{{\|.*?\|\}}"),
    **{end: (r";[^\n]*", QUOTED) for end in ("dune", "dune-project")},
    ".hd": (HASH, rf'"""(?:\\.|[^\\])*?"""|{QUOTED}|{LETTER}'),
    ".hln": (HASH, rf"{QUOTED}|{LETTER}"),
    ".hs": (rf"(?<!{HS_SYMBOL})--+(?!{HS_SYMBOL})[^\n]*" r"|\{-(?:\{-.*?-\}|(?!\{-|-\}).)*-\}",
            rf"\{{-#.*?#-\}}|{QUOTED}|(?<![\w']){LETTER}"),  # compiler pragmas are source
    **{end: (HASH, QUOTED) for end in (".toml", ".rbs", ".ini", ".clang-tidy", ".opam")},
    "Steepfile": (HASH, rf"{QUOTED}|{TEXTS}"),
    "Makefile": (HASH, QUOTED),
    **{end: (r"<!--.*?-->", QUOTED) for end in (".xml", ".csproj")},
    ".d": (rf"{SLASHES}|/\+.*?\+/", rf"{QUOTED}|{LETTER}|`[^`]*`"),
    ".cr": (HASH, rf"{QUOTED}|{LETTER}|{PATTERN}"),
    ".hlv": (HASH, rf"{QUOTED}|{LETTER}"),
    ".v": (SLASHES, rf"\br(?:'[^']*'|\"[^\"]*\")|'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"|`(?:\\.|[^`\\])*`"),  # a text may span lines
    ".scala": (r"//(?!> using)[^\n]*|/\*.*?\*/", rf'""".*?"""+|{QUOTED}|{LETTER}'),  # //> using names the packages, so it is source
    ".chop": (r"//[^\n]*", rf'\br(?P<hashes>#*)(?:""".*?"""|"[^\n]*?")(?P=hashes)|""".*?"""|{QUOTED}|{LETTER}'),
    ".cpp": (SLASHES, rf"{QUOTED}|{LETTER}"),
    ".tas": (SLASHES, QUOTED),
    **{end: (SLASHES, rf'""".*?"""|{QUOTED}|{LETTER}') for end in (".kt", ".kts", ".goose")},
    ".prpl": (SLASHES, r"`(?:\\.|[^`\\])*`"),
    ".gleam": (r"//[^\n]*", r'"(?:\\.|[^"\\])*"'),  # a text may go on for many lines
    ".fs": (r"//[^\n]*|\(\*(?!\)).*?\*\)", rf'"""(?:\\.|[^\\])*?"""|{QUOTED}|{LETTER}'),  # (*) is a function
    ".fsproj": (r"<!--.*?-->", QUOTED),
    ".json": (r"(?!)", QUOTED),
    ".cirru": (r"(?!)", QUOTED),
}

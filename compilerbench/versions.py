"""Strict semantic-version identity and contributor manifest validation."""
from pathlib import Path
import re
from urllib.parse import urlsplit

from compilerbench import runner

# Build metadata is retained in the identity but ignored for SemVer precedence.
CORE = r"(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)"
IDENT = r"[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*"
SEMVER = re.compile(rf"{CORE}(?:-({IDENT}))?(?:\+({IDENT}))?")
ADAPTER = re.compile(r"[a-z0-9][a-z0-9-]{0,39}")
PORTABLE = {"node", "python3", "ruby"}
PORTABLE_AOT = {"sidra"}

def version_key(version):
    if not isinstance(version,str) or len(version)>100:
        raise ValueError("version must be a SemVer string")
    m=SEMVER.fullmatch(version)
    if not m:
        raise ValueError(f"not a full SemVer: {version}")
    prefix=tuple(int(m[i]) for i in (1,2,3))
    prerelease=()
    for token in (m[4] or "").split(".") if m[4] else ():
        if token.isascii() and token.isdigit():
            if len(token)>1 and token.startswith("0"):
                raise ValueError("numeric prerelease identifiers cannot have leading zeroes")
            prerelease+=((0,int(token)),)
        else:
            prerelease+=((1,token),)
    return (*prefix,not bool(m[4]),prerelease)

def version_identity_key(version):
    return (version_key(version),version)

def version_without_build(version):
    version_key(version)
    return version.split("+",1)[0]

def validate_version(row,name,adapter):
    expected={"schema","adapter","version","tool","source","lane","build_contains"}
    if set(row)!=expected or row["schema"]!=1 or row["adapter"]!=adapter["id"] or row["version"]!=name:
        raise ValueError("version must match its filename and adapter and use schema 1")
    version_key(name)
    source=row["source"]
    if not isinstance(source,dict) or set(source)!={"url","revision"}:
        raise ValueError("source requires a URL and exact revision")
    url=urlsplit(source["url"])
    if url.scheme!="https" or not url.hostname or url.username or url.password or not isinstance(source["revision"],str) \
            or not source["revision"].strip() or len(source["revision"])>200:
        raise ValueError("source must identify a public HTTPS release and revision, without credentials")
    contains=row["build_contains"]
    if not isinstance(contains,str) or len(contains)>120 or "\n" in contains or "\r" in contains:
        raise ValueError("build_contains must be a short exact version-banner fragment or empty")
    kind=adapter["pipeline"]
    if kind=="c-native-v1":
        tool=adapter["native_entry"]
        if not re.fullmatch(tool+r"(?:-[0-9]+)?",row["tool"]) or row["lane"]!="c-linux-x86_64-1cpu":
            raise ValueError("native version needs the registered compiler family and native C lane")
    elif kind=="portable-process-v1":
        runtime=adapter["runtime"]
        if runtime not in PORTABLE or not re.fullmatch(re.escape(runtime)+r"(?:[.-][0-9]+(?:\.[0-9]+)*)?",row["tool"]) \
                or row["lane"]!="portable-semantics-v1":
            raise ValueError("portable version needs the registered executable family and semantic lane")
    elif kind=="portable-aot-v1":
        compiler=adapter["compiler"]
        if compiler not in PORTABLE_AOT or not re.fullmatch(re.escape(compiler)+r"(?:[.-][0-9]+(?:\.[0-9]+)*)?",row["tool"]) \
                or row["lane"]!="portable-semantics-v1":
            raise ValueError("portable AOT version needs the registered compiler family and semantic lane")
    else:
        raise ValueError("an adapter without an implementation cannot register executable versions")
    return row

def read_versions(root,adapters):
    root=Path(root)
    out={}
    for p in sorted((root/"versions").glob("*/*.json")):
        adapter=p.parent.name
        if adapter not in adapters or not ADAPTER.fullmatch(adapter) or p.is_symlink():
            raise ValueError(f"unknown adapter in {p.relative_to(root)}")
        key=adapter,p.stem
        if key in out:
            raise ValueError(f"duplicate version identity: {key}")
        out[key]=validate_version(runner.read_json(p),p.stem,adapters[adapter])
    return out

def observed_version(banner):
    py=re.match(r"Python\s+("+CORE+r")(a|b|rc)([0-9]+)(?:$|\s)",banner)
    if py:
        label={"a":"alpha","b":"beta","rc":"rc"}[py[5]]
        return f"{py[1]}-{label}.{int(py[6])}"
    matches=list(re.finditer(r"(?<![0-9A-Za-z.])v?("+CORE+r"(?:-"+IDENT+r")?)(?![0-9A-Za-z.])",banner.split("\n",1)[0]))
    m=matches[-1] if matches else None
    if not m:
        return None
    try:
        return version_without_build(m[1])
    except ValueError:
        return None

def matches(row,banner):
    return (observed_version(banner)==version_without_build(row["version"])
            and (not row["build_contains"] or row["build_contains"] in banner))


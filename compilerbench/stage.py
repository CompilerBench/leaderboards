"""SHA-locked official Debian GCC data extraction for disposable runner previews."""
import hashlib
from pathlib import Path
import platform
import re
import subprocess
from urllib.parse import urlsplit
from urllib.request import urlopen

from compilerbench import ranking,runner,versions

HOST="https://deb.debian.org/debian/"
LOCK=runner.ROOT/"toolchains/debian-gcc.json"

def load(registry):
    doc=runner.read_json(LOCK)
    if set(doc)!={"schema","gcc"} or doc["schema"]!=1:
        raise ValueError("unknown Debian package lock schema")
    for v,e in doc["gcc"].items():
        major=versions.version_key(v)[0]
        if ("gcc",v) not in registry or e["compiler"]!=f"x86_64-linux-gnu-gcc-{major}":
            raise ValueError("locked package release is not registered")
        if len(e["packages"])!=3:
            raise ValueError("GCC lock must contain its compiler, cpp and development runtime")
        filenames=set()
        for package in e["packages"]:
            path=package["path"]
            pattern=rf"pool/main/g/gcc-{major}/(?:gcc-{major}(?:-x86-64-linux-gnu)?|cpp-{major}(?:-x86-64-linux-gnu)?|libgcc-{major}-dev)_[A-Za-z0-9.+~-]+_amd64\.deb"
            if not re.fullmatch(pattern,path) or not ranking.positive(package["bytes"],60_000_000) \
                    or not ranking.sha(package["sha256"]):
                raise ValueError("only checksum-locked GCC amd64 Debian archive packages are permitted")
            filenames.add(Path(path).name.split("_",1)[0].split("-",1)[0])
        if filenames!={"gcc","cpp","libgcc"}:
            raise ValueError("GCC lock is missing a package role")
    return doc["gcc"]

def unpack(spec,folder):
    if platform.system()!="Linux" or platform.machine()!="x86_64":
        raise ValueError("locked Debian compiler staging requires Linux x86-64")
    root=folder/"toolchain"
    root.mkdir()
    for package in spec["packages"]:
        url=HOST+package["path"]
        target=folder/Path(package["path"]).name
        sha=hashlib.sha256()
        count=0
        with urlopen(url,timeout=35) as stream,target.open("xb") as output:
            actual=urlsplit(stream.geturl())
            if actual.scheme!="https" or actual.netloc!="deb.debian.org":
                raise ValueError("package redirected outside the trusted Debian archive host")
            while chunk:=stream.read(128*1024):
                count+=len(chunk)
                if count>package["bytes"]:
                    raise ValueError("package exceeded its locked byte size")
                sha.update(chunk)
                output.write(chunk)
        if count!=package["bytes"] or sha.hexdigest()!=package["sha256"]:
            raise ValueError("download did not match its byte size and SHA-256")
        # Extract data only; no package installation or maintainer scripts are run.
        subprocess.run(["dpkg-deb","-x",str(target),str(root)],check=True,timeout=45)
        target.unlink()
    return str(root/"usr/bin"/spec["compiler"])


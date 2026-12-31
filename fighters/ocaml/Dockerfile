FROM debian:trixie-slim AS ocamlopt-dev
RUN apt-get update && apt-get install -y --no-install-recommends bzip2 ca-certificates curl gcc libc6-dev libgmp-dev make opam patch pkg-config unzip && rm -rf /var/lib/apt/lists/*
ENV OPAMROOT=/opt/opam OPAMROOTISOK=1 PATH=/opt/opam/default/bin:/usr/local/bin:/usr/bin:/bin
# opam gets the newest OCaml and dune, and compiles them once per machine.
RUN opam init --bare --no-setup --disable-sandboxing --yes && opam switch create default --formula '"ocaml-base-compiler" {>= "5.5"}' --yes && opam install dune --yes && opam clean --all-switches --download-cache --logs

# The program is linked statically, so it runs on a plain Debian.
FROM debian:trixie-slim AS ocamlopt-app

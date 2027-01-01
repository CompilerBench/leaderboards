FROM debian:trixie-slim AS toolchain
ARG VERSION=v0.9.3
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl xz-utils \
 && arch="$(uname -m)" \
 && case "$arch" in x86_64|amd64) target=x86_64 ;; aarch64|arm64) target=arm64 ;; *) echo "unsupported arch: $arch" >&2; exit 1 ;; esac \
 && curl -fsSL "https://github.com/wyve-lang/wyve/releases/download/${VERSION}/wyvec-linux-${target}.tar.xz" | tar -xJ --strip-components=1 -C /usr/local/bin \
 && wyvec --version

# wyvec hands LLVM IR to clang, which also links.
FROM debian:trixie-slim AS wyve-dev
RUN apt-get update && apt-get install -y --no-install-recommends clang libc6-dev && rm -rf /var/lib/apt/lists/*
COPY --from=toolchain /usr/local/bin/wyvec /usr/local/bin/wyvec

FROM debian:trixie-slim AS wyve-app

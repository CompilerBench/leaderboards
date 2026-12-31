FROM debian:trixie-slim AS toolchain
ARG VERSION=v0.11.0
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates clang curl git libc6-dev \
 && arch="$(uname -m)" && case "$arch" in aarch64|arm64) arch=arm64 ;; x86_64|amd64) arch=x86_64 ;; esac \
 && mkdir /opt/sidra \
 && curl -fsSL "https://github.com/sidra-lang/sidra.sdr/releases/download/$VERSION/sidra-$VERSION-linux-$arch.tar.gz" \
    | tar -xz --strip-components=1 -C /opt/sidra \
 && test -x /opt/sidra/bin/sidra \
 && apt-get purge -y --auto-remove curl && rm -rf /var/lib/apt/lists/*
ENV PATH=/opt/sidra/bin:/usr/local/bin:/usr/bin:/bin

# Once per machine, Sidra compiles the parts of its standard library that every program needs,
# and keeps them in ~/.cache/sidra. A hello world warms that cache with nothing from this project.
FROM toolchain AS hello
WORKDIR /hello
COPY <<'EOF' sidra.toml
name = "hello"
version = "0.1.0"
EOF
COPY <<'EOF' src/main.sdr
def main(): Void = {
  printLn("Hello, world!")
}
EOF
COPY <<'EOF' tests/hello_test.sdr
def main(): Void = {
  assert(1 + 1 == 2)
}
EOF
RUN sidra build --dev -o build/hello && sidra test

FROM toolchain AS sidra-dev
COPY --from=hello /root/.cache/sidra /root/.cache/sidra

FROM debian:trixie-slim AS sidra-app

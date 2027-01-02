FROM debian:trixie-slim AS toolchain
ARG VERSION=0.4.8
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl git gcc libc6-dev \
 && arch="$(uname -m)" \
 && case "$arch" in x86_64) target=x86_64 ;; aarch64) target=arm64 ;; *) echo "unsupported arch: $arch" >&2; exit 1 ;; esac \
 && tarball="pion-${VERSION}-linux-${target}.tar.gz" \
 && base="https://github.com/AFK-surf/pion/releases/download/v${VERSION}" \
 && curl -fsSLO "${base}/${tarball}" \
 && curl -fsSLO "${base}/${tarball}.sha256" \
 && sha256sum -c "${tarball}.sha256" \
 && mkdir -p /opt/pion \
 && tar -xzf "${tarball}" --strip-components=1 -C /opt/pion \
 && rm -f "${tarball}" "${tarball}.sha256" \
 && test -x /opt/pion/bin/pionc \
 && apt-get purge -y --auto-remove curl && rm -rf /var/lib/apt/lists/*
ENV PATH=/opt/pion/bin:/usr/local/bin:/usr/bin:/bin

# Warm the compiler CAS with a standalone hello world (never this project or its packages).
FROM toolchain AS hello
WORKDIR /hello
COPY <<'EOF' pion.toml
[package]
name = "hello"
version = "0.1.0"
EOF
COPY <<'EOF' src/main.pion
pub fn main(world : World) -> Int {
  io_println(world, "hello")
  0
}
EOF
COPY <<'EOF' src/main_test.pion
test "hello" {
  assert(1 + 1 == 2, "math")
}
EOF
RUN pionc build -o /tmp/hello && pionc build --release -o /tmp/hello-rel && pionc test && rm -f /tmp/hello /tmp/hello-rel

FROM toolchain AS pionc-dev
COPY --from=hello /root/.cache/pion/cas /root/.cache/pion/cas

FROM debian:trixie-slim AS pionc-app

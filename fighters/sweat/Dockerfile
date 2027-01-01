FROM debian:trixie-slim AS toolchain
ARG VERSION=1.3.2
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && arch="$(uname -m)" \
 && case "$arch" in x86_64|amd64) target=x86_64 ;; aarch64|arm64) target=aarch64 ;; *) echo "unsupported arch: $arch" >&2; exit 1 ;; esac \
 && tarball="sweat-${VERSION}-linux-${target}-native.tar.gz" \
 && base="https://github.com/taserob/sweat-lang/releases/download/v${VERSION}" \
 && curl -fsSLO "${base}/${tarball}" \
 && curl -fsSLO "${base}/sweat-${VERSION}.sha256" \
 && grep "  ${tarball}\$" "sweat-${VERSION}.sha256" | sha256sum -c - \
 && tar -xzf "${tarball}" --strip-components=2 -C /usr/local/bin "sweat-${VERSION}-linux-${target}-native/bin/sweat" \
 && chmod +x /usr/local/bin/sweat \
 && /usr/local/bin/sweat --version

FROM debian:trixie-slim AS sweat-dev
COPY --from=toolchain /usr/local/bin/sweat /usr/local/bin/sweat

FROM debian:trixie-slim AS sweat-app

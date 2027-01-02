FROM debian:trixie-slim AS toolchain
ARG VERSION=0.5.6
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl libstdc++6 libtinfo6 zlib1g \
 && arch="$(uname -m)" \
 && case "$arch" in x86_64|amd64) target=x86_64 ;; aarch64|arm64) target=aarch64 ;; *) echo "unsupported arch: $arch" >&2; exit 1 ;; esac \
 && tarball="h-${VERSION}-linux-${target}.tar.gz" \
 && base="https://github.com/hlangdev/h-lang/releases/download/v${VERSION}" \
 && curl -fsSLO "${base}/${tarball}" \
 && curl -fsSLO "${base}/SHA256SUMS.txt" \
 && grep "  ${tarball}\$" SHA256SUMS.txt | sha256sum -c - \
 && tar -xzf "${tarball}" --strip-components=1 -C /usr/local \
    "h-${VERSION}-linux-${target}/bin/hlc" \
    "h-${VERSION}-linux-${target}/share/h" \
 && chmod +x /usr/local/bin/hlc \
 && /usr/local/bin/hlc --version

FROM debian:trixie-slim AS hlc-dev
RUN apt-get update && apt-get install -y --no-install-recommends gcc libc6-dev libstdc++6 libtinfo6 zlib1g && rm -rf /var/lib/apt/lists/*
COPY --from=toolchain /usr/local/bin/hlc /usr/local/bin/hlc
COPY --from=toolchain /usr/local/share/h /usr/local/share/h

FROM debian:trixie-slim AS hlc-app

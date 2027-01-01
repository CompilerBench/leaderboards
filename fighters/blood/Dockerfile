FROM debian:trixie-slim AS blood-dev
ARG VERSION=0.0.28
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl git clang libc6-dev \
 && arch="$(uname -m)" \
 && case "$arch" in x86_64|amd64) target=x86_64 ;; aarch64|arm64) target=arm64 ;; *) echo "unsupported arch: $arch" >&2; exit 1 ;; esac \
 && tarball="blood-${VERSION}-linux-${target}.tar.gz" \
 && base="https://github.com/anomalyco/blood/releases/download/v${VERSION}" \
 && curl -fsSLO "${base}/${tarball}" \
 && curl -fsSLO "${base}/SHA256SUMS.txt" \
 && grep "  ${tarball}\$" SHA256SUMS.txt | sha256sum -c - \
 && mkdir -p /opt/blood \
 && tar -xzf "${tarball}" -C /opt/blood \
 && ln -s /opt/blood/blood /usr/local/bin/blood \
 && rm -f "${tarball}" SHA256SUMS.txt \
 && /usr/local/bin/blood --version \
 && apt-get purge -y --auto-remove curl && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS blood-app

FROM debian:trixie-slim AS zev-dev
ARG ZEV_VERSION=v0.3.0
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl && \
    rm -rf /var/lib/apt/lists/* && \
    arch="$(uname -m)" && \
    case "$arch" in \
      x86_64) zarch="x86_64" ;; \
      aarch64|arm64) zarch="aarch64" ;; \
      *) echo "unsupported arch: $arch" >&2; exit 1 ;; \
    esac && \
    url="https://github.com/zev-lang/zev/releases/download/${ZEV_VERSION}/zev-${ZEV_VERSION}-linux-${zarch}" && \
    curl -fsSL "$url" -o /usr/local/bin/zev && \
    chmod +x /usr/local/bin/zev && \
    mkdir -p /usr/local/share/zev && \
    curl -fsSL "https://codeload.github.com/zev-lang/zev/tar.gz/refs/tags/${ZEV_VERSION}" | \
    tar -xz -C /usr/local/share/zev --strip-components=1 "zev-${ZEV_VERSION#v}/std" && \
    zev --version

FROM debian:trixie-slim AS zev-app

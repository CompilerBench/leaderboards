FROM debian:trixie-slim AS toolchain
ARG TARGETARCH
ARG VERSION=0.35.0
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl gzip tar && rm -rf /var/lib/apt/lists/*
RUN set -eux; \
    case "$TARGETARCH" in arm64) arch=aarch64;; amd64) arch=x86_64;; *) exit 1;; esac; \
    base="https://github.com/jihoop-lang/jihoop/releases/download/v${VERSION}"; \
    mkdir -p /opt/jihoop/bin /tmp/download; cd /tmp/download; \
    curl -fsSLO "$base/jihoop-$arch-linux.gz"; curl -fsSLO "$base/SHA256SUMS"; \
    grep "jihoop-$arch-linux.gz$" SHA256SUMS | sha256sum -c -; \
    gzip -dc "jihoop-$arch-linux.gz" > /opt/jihoop/bin/jihoop; chmod 755 /opt/jihoop/bin/jihoop; \
    curl -fsSL "https://github.com/jihoop-lang/jihoop/archive/refs/tags/v${VERSION}.tar.gz" -o source.tar.gz; \
    tar -xzf source.tar.gz "jihoop-${VERSION}/lib"; \
    mv "jihoop-${VERSION}/lib" /opt/jihoop/lib; \
    /opt/jihoop/bin/jihoop --version
FROM debian:trixie-slim AS native-dev
COPY --from=toolchain /opt/jihoop /opt/jihoop
ENV PATH=/opt/jihoop/bin:/usr/local/bin:/usr/bin:/bin
FROM debian:trixie-slim AS native-app

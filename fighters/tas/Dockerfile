FROM debian:trixie-slim AS toolchain
ARG VERSION=5.114.514
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && arch="$(uname -m)" \
 && case "$arch" in \
      aarch64|arm64) target=linux-arm64; sha=31f83fd303b3a389a4044dd84600d6a76b3112e59a225d5c35d625b8707b8804 ;; \
      *) echo "unsupported arch: $arch" >&2; exit 1 ;; \
    esac \
 && tarball="tas-${VERSION}-${target}.tar.gz" \
 && curl -fsSL "https://github.com/321sssrt-bit/tas/releases/download/v${VERSION}/${tarball}" -o "/tmp/${tarball}" \
 && echo "${sha}  /tmp/${tarball}" | sha256sum -c - \
 && mkdir -p /usr/local/lib/tas \
 && tar -xzf "/tmp/${tarball}" --strip-components=1 -C /usr/local/lib/tas \
 && chmod +x /usr/local/lib/tas/tas \
 && ln -s /usr/local/lib/tas/tas /usr/local/bin/tas \
 && rm -f "/tmp/${tarball}" \
 && /usr/local/bin/tas --version

FROM debian:trixie-slim AS tas-dev
COPY --from=toolchain /usr/local/ /usr/local/

FROM debian:trixie-slim AS tas-app

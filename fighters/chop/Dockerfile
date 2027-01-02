FROM --platform=$BUILDPLATFORM debian:trixie-slim AS toolchain
ARG TARGETARCH
ARG VERSION=0.0.11
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && case "$TARGETARCH" in amd64) arch=x64 ;; arm64) arch=arm64 ;; *) echo "Unsupported architecture: $TARGETARCH" >&2; exit 1 ;; esac \
 && archive="chop-${VERSION}-linux-${arch}.tar.gz" \
 && base="https://github.com/gricha/chop/releases/download/v${VERSION}" \
 && curl -fsSLO "$base/$archive" \
 && curl -fsSLO "$base/SHA256SUMS" \
 && awk -v file="$archive" '$2 == file' SHA256SUMS | sha256sum -c - \
 && mkdir /opt/chop \
 && tar -xzf "$archive" --strip-components=1 -C /opt/chop \
 && test -x /opt/chop/chop

FROM debian:trixie-slim AS chop-dev
COPY --from=toolchain /opt/chop /opt/chop
ENV PATH="/opt/chop:${PATH}"

FROM debian:trixie-slim AS chop-app

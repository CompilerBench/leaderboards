FROM debian:trixie-slim AS toolchain
ARG VERSION=weekly.2027.01
ARG RELEASES=https://github.com/naxlang/nax/releases/download
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && arch="$(dpkg --print-architecture)" \
 && curl -fsSL "$RELEASES/$VERSION/nax-$VERSION-linux-$arch.tar.gz" \
  | tar -xz -C /usr/local nax/bin/nax nax/std "nax/lib/linux_$arch"

FROM debian:trixie-slim AS nax-dev
COPY --from=toolchain /usr/local/nax /usr/local/nax
RUN ln -s ../nax/bin/nax /usr/local/bin/nax

FROM debian:trixie-slim AS nax-app

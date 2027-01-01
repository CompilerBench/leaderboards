FROM debian:trixie-slim AS toolchain
ARG REV=179ef03e17e70630ed9afbb670ba9201f5c1c97a
ARG SHA256=8496088ff8a600d84c695e31a6d6bffed6f8e5636454139bd06d7af7de1d6a84
WORKDIR /src
RUN apt-get update && apt-get install -y --no-install-recommends \
        ca-certificates curl gcc libc6-dev binutils musl-tools musl-dev tcc libtcc-dev xz-utils xzdec \
    && curl -fsSL --retry 3 "https://codeload.github.com/catoncat/goodboy/tar.gz/${REV}" -o /tmp/goodboy.tar.gz \
    && echo "${SHA256}  /tmp/goodboy.tar.gz" | sha256sum -c - \
    && tar -xzf /tmp/goodboy.tar.gz --strip-components=1 \
    && sh tools/kit-linux.sh /opt/goodboy

FROM debian:trixie-slim AS native-dev
COPY --from=toolchain /opt/goodboy /opt/goodboy
ENV PATH="/opt/goodboy:$PATH"
RUN goodboy --version

FROM debian:trixie-slim AS native-app

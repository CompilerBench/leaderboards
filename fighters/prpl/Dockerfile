# PRPL toolchain on Debian Trixie (arm64) with TinyCC for fast dev loops and musl-gcc for static release builds.
FROM debian:trixie-slim AS toolchain
ARG PRPL_VERSION=1.0.0-alpha.8.9
ARG PRPL_SHA256=89c2dc04dcd097f02e3c57aa19c3c6e71488ce44d66ed1e2888cd169cff7bd3a
RUN apt-get update && apt-get install -y --no-install-recommends \
        ca-certificates curl gcc musl-tools tcc \
 && rm -rf /var/lib/apt/lists/*
RUN curl -fsSL --retry 3 -o /tmp/prpl.tar.gz \
        "https://github.com/thecharge/prpl-lang/releases/download/v${PRPL_VERSION}/prpl-v${PRPL_VERSION}-linux-aarch64.tar.gz" \
 && echo "${PRPL_SHA256}  /tmp/prpl.tar.gz" | sha256sum -c - \
 && mkdir -p /kit/usr/local/bin \
 && tar -xzf /tmp/prpl.tar.gz -C /tmp \
 && install -m 0755 "/tmp/prpl-v${PRPL_VERSION}-linux-aarch64/prpl" /kit/usr/local/bin/prpl \
 && rm -rf /tmp/prpl.tar.gz "/tmp/prpl-v${PRPL_VERSION}-linux-aarch64"

FROM debian:trixie-slim AS musl-dev
RUN apt-get update && apt-get install -y --no-install-recommends \
        gcc musl-tools tcc \
 && rm -rf /var/lib/apt/lists/*
COPY --from=toolchain /kit/usr/local/bin/prpl /usr/local/bin/prpl

FROM debian:trixie-slim AS musl-app

FROM debian:trixie-slim AS c11-dev
RUN apt-get update && apt-get install -y --no-install-recommends \
        gcc musl-tools \
 && rm -rf /var/lib/apt/lists/*
COPY --from=toolchain /kit/usr/local/bin/prpl /usr/local/bin/prpl

FROM debian:trixie-slim AS c11-app

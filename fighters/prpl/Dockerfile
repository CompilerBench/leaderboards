# PRPL toolchain on Debian Trixie (arm64 / amd64) with musl-gcc for fast dev loops and static release builds.
FROM debian:trixie-slim AS toolchain
ARG PRPL_VERSION=1.0.0-alpha.8.9
ARG PRPL_SHA256_ARM64=89c2dc04dcd097f02e3c57aa19c3c6e71488ce44d66ed1e2888cd169cff7bd3a
ARG PRPL_SHA256_AMD64=aea8e76ed3ad89bc6dcf47f9a634d7a234903799f3a9cf9784ea0875af50380d
RUN apt-get update && apt-get install -y --no-install-recommends \
        ca-certificates curl \
 && rm -rf /var/lib/apt/lists/*
RUN arch="$(uname -m)" \
 && if [ "$arch" = "aarch64" ]; then sha="$PRPL_SHA256_ARM64"; else sha="$PRPL_SHA256_AMD64"; fi \
 && curl -fsSL --retry 3 -o /tmp/prpl.tar.gz \
        "https://github.com/thecharge/prpl-lang/releases/download/v${PRPL_VERSION}/prpl-v${PRPL_VERSION}-linux-${arch}.tar.gz" \
 && echo "${sha}  /tmp/prpl.tar.gz" | sha256sum -c - \
 && mkdir -p /kit/usr/local/bin \
 && tar -xzf /tmp/prpl.tar.gz -C /tmp \
 && install -m 0755 "/tmp/prpl-v${PRPL_VERSION}-linux-${arch}/prpl" /kit/usr/local/bin/prpl \
 && rm -rf /tmp/prpl.tar.gz "/tmp/prpl-v${PRPL_VERSION}-linux-${arch}"

FROM debian:trixie-slim AS musl-dev
RUN apt-get update && apt-get install -y --no-install-recommends \
        gcc linux-libc-dev musl-tools \
 && rm -rf /var/lib/apt/lists/* \
 && arch="$(uname -m)" \
 && ln -s /usr/include/linux "/usr/include/${arch}-linux-musl/linux" \
 && ln -s /usr/include/asm-generic "/usr/include/${arch}-linux-musl/asm-generic" \
 && ln -s "/usr/include/${arch}-linux-gnu/asm" "/usr/include/${arch}-linux-musl/asm"
COPY --from=toolchain /kit/usr/local/bin/prpl /usr/local/bin/prpl

FROM debian:trixie-slim AS musl-app

FROM debian:trixie-slim AS c11-dev
RUN apt-get update && apt-get install -y --no-install-recommends \
        gcc libc6-dev linux-libc-dev musl-tools \
 && rm -rf /var/lib/apt/lists/* \
 && arch="$(uname -m)" \
 && ln -s /usr/include/linux "/usr/include/${arch}-linux-musl/linux" \
 && ln -s /usr/include/asm-generic "/usr/include/${arch}-linux-musl/asm-generic" \
 && ln -s "/usr/include/${arch}-linux-gnu/asm" "/usr/include/${arch}-linux-musl/asm"
COPY --from=toolchain /kit/usr/local/bin/prpl /usr/local/bin/prpl

FROM debian:trixie-slim AS c11-app

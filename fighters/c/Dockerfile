# Every stage starts from the same empty Linux image, so what a stage adds is what C needs.
FROM debian:trixie-slim AS ftlc-dl
ARG FTLC_VERSION=0.6.3
ARG LIBMD_VERSION=1.1.0
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl xz-utils \
 && arch="$(uname -m)" \
 && case "$arch" in \
      aarch64|arm64) bin=ftlc-a64-linux; sha=10faafdf7eaf440132b3a4507f12f80795c6db7382a0bfcbcda4c3fe592fa035 ;; \
      x86_64|amd64) bin=ftlc-x64-linux; sha=85075f66bdfbdf12bdf1c301d0cebaf24a9856475c8fba9d4fbd73845e6e322a ;; \
      *) echo "unsupported arch: $arch" >&2; exit 1 ;; \
    esac \
 && curl -fsSL --retry 3 "https://github.com/rysana-os/ftlc/releases/download/${FTLC_VERSION}/${bin}" -o /usr/local/bin/ftlc \
 && echo "${sha}  /usr/local/bin/ftlc" | sha256sum -c - \
 && chmod +x /usr/local/bin/ftlc \
 && curl -fsSL --retry 3 "https://libbsd.freedesktop.org/releases/libmd-${LIBMD_VERSION}.tar.xz" -o /tmp/libmd.tar.xz \
 && echo "1bd6aa42275313af3141c7cf2e5b964e8b1fd488025caf2f971f43b00776b332  /tmp/libmd.tar.xz" | sha256sum -c - \
 && tar -xf /tmp/libmd.tar.xz -C /tmp \
 && mkdir -p /usr/local/include /usr/local/lib/md \
 && printf '#define _GNU_SOURCE 1\n' > /usr/local/lib/md/config.h \
 && cp /tmp/libmd-${LIBMD_VERSION}/include/sha2.h /tmp/libmd-${LIBMD_VERSION}/include/sha256.h /usr/local/include/ \
 && cp /tmp/libmd-${LIBMD_VERSION}/src/sha2.c /tmp/libmd-${LIBMD_VERSION}/src/local-link.h /usr/local/lib/md/ \
 && ftlc -O3 -DSHA2_UNROLL_TRANSFORM -I/usr/local/include -I/usr/local/lib/md -c /usr/local/lib/md/sha2.c -o /usr/local/lib/md/sha2.o \
 && rm -rf /tmp/libmd*

FROM debian:trixie-slim AS ftlc-dev
COPY --from=ftlc-dl /usr/local/bin/ftlc /usr/local/bin/ftlc
COPY --from=ftlc-dl /usr/local/include /usr/local/include
COPY --from=ftlc-dl /usr/local/lib /usr/local/lib

FROM debian:trixie-slim AS ftlc-app

FROM debian:trixie-slim AS libraries
RUN apt-get update && apt-get install -y --no-install-recommends make libc6-dev libmd-dev

# GCC brings its static analyzer and the sanitizers along.
FROM libraries AS gcc-dev
RUN apt-get install -y --no-install-recommends gcc && rm -rf /var/lib/apt/lists/*

# Clang keeps its analyzer in clang-tidy, and the sanitizers in libclang-rt-dev.
FROM libraries AS clang-dev
RUN apt-get install -y --no-install-recommends clang clang-tidy libclang-rt-dev && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS gcc-app

FROM debian:trixie-slim AS clang-app

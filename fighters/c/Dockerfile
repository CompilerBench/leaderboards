# Every stage starts from the same empty Linux image, so what a stage adds is what C needs.
FROM debian:trixie-slim AS ftlc-dl
ARG FTLC_VERSION=0.6.2
ARG LIBMD_VERSION=1.1.0
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl xz-utils binutils \
 && arch="$(uname -m)" \
 && case "$arch" in \
      aarch64|arm64) bin=ftlc-a64-linux; sha=6d856ee44332223061b4c559b2f54d5510e0407d660e20d5649019a7e4adeed6 ;; \
      x86_64|amd64) bin=ftlc-x64-linux; sha=67616cd9ab90d3e6ac9d6ac946d29fc38cf2ae6886465ee05f58a2b10b506d68 ;; \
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
 && ftlc -O3 -I/usr/local/lib/md -I/usr/local/include -c /usr/local/lib/md/sha2.c -o /tmp/sha2.o \
 && ar rcs /usr/local/lib/libmd.a /tmp/sha2.o \
 && rm -rf /tmp/libmd* /tmp/sha2.o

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

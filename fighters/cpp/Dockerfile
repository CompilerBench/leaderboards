# Every stage starts from the same empty Linux image, so what a stage adds is what C++ needs.
FROM debian:trixie-slim AS libraries
RUN apt-get update && apt-get install -y --no-install-recommends \
        xmake mold libc6-dev libgmp-dev libgtest-dev libssl-dev libpcre2-dev libmimalloc-dev ca-certificates curl

# Glaze is not in trixie, so its headers come from the pinned release tarball.
ARG GLAZE_VERSION=9.1.0
ARG GLAZE_SHA256=55f8a675397c505f9bee6c160e1c26b0085868f185d04d7a7727531fdbff4bd4
RUN curl -fsSL -o /tmp/glaze.tar.gz https://github.com/stephenberry/glaze/archive/refs/tags/v${GLAZE_VERSION}.tar.gz \
    && echo "${GLAZE_SHA256}  /tmp/glaze.tar.gz" | sha256sum -c - \
    && tar -xzf /tmp/glaze.tar.gz -C /tmp \
    && cp -r /tmp/glaze-${GLAZE_VERSION}/include/glaze /usr/local/include/glaze \
    && rm -rf /tmp/glaze.tar.gz /tmp/glaze-${GLAZE_VERSION}

# xmake refuses to run as root unless told it is fine in a container.
ENV XMAKE_ROOT=y

# GCC brings its standard library and the sanitizers along.
FROM libraries AS gcc-dev
RUN apt-get install -y --no-install-recommends g++ && rm -rf /var/lib/apt/lists/*

# Clang uses GCC's standard library, and keeps the sanitizers in libclang-rt-dev.
FROM libraries AS clang-dev
RUN apt-get install -y --no-install-recommends clang libclang-rt-dev && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS gcc-app
RUN apt-get update && apt-get install -y --no-install-recommends libgmpxx4ldbl libssl3t64 libstdc++6 libmimalloc3 && rm -rf /var/lib/apt/lists/*

FROM gcc-app AS clang-app

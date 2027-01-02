FROM debian:trixie-slim AS download
ARG VERSION=0.0.1
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && mkdir -p /opt/compiler /opt/interpreter \
 && curl -fsSL "https://github.com/MichaelEstes/Spite/releases/download/v$VERSION/spite-ubuntu-24.04-arm-clang.tar.gz" | tar -xz -C /opt/compiler \
 && curl -fsSL "https://github.com/MichaelEstes/Spite/releases/download/v$VERSION/spite_embedded_interpreter-ubuntu-24.04-arm-clang.tar.gz" | tar -xz -C /opt/interpreter

FROM debian:trixie-slim AS compiled-dev
RUN apt-get update && apt-get install -y --no-install-recommends gcc libc6-dev libc6-dbg libstdc++6 libgmp-dev libpcre2-dev libssl-dev valgrind && rm -rf /var/lib/apt/lists/*
COPY --from=download /opt/compiler /opt/spite
RUN ln -s /opt/spite/spite /usr/local/bin/spite && spite -version

FROM debian:trixie-slim AS compiled-app

FROM debian:trixie-slim AS interpreted-app
RUN apt-get update && apt-get install -y --no-install-recommends libstdc++6 libgmp10 libpcre2-8-0 libssl3t64 && rm -rf /var/lib/apt/lists/*
COPY --from=download /opt/interpreter /opt/spite
RUN ln -s /opt/spite/spite_embedded_interpreter /usr/local/bin/spite && spite -version

FROM interpreted-app AS interpreted-dev
RUN apt-get update && apt-get install -y --no-install-recommends libc6-dbg valgrind && rm -rf /var/lib/apt/lists/*

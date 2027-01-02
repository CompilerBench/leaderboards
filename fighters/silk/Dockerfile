FROM debian:trixie-slim AS toolchain
ARG VERSION=14046-8b83a55afb99
ARG SHA256=5b627f367bd3448a62e363fedd651d8f210f61f6a89d261ba05c8472256ee6a5
ARG REVISION=8b83a55afb992a5aa2a6193a360e1d9c605c7358
ARG SOURCE_SHA256=f254edcb8c7226e47c96366c9d0094988d53cc96297d19fdde8c99cbcaafc154
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && curl -fsSL "https://releases.silklang.org/${VERSION}/silk-linux-x86_64.tar.gz" -o silk.tar.gz \
 && echo "${SHA256}  silk.tar.gz" | sha256sum -c - \
 && mkdir /opt/silk && tar -xzf silk.tar.gz -C /opt/silk

# Silk publishes Linux seeds for x86-64. On ARM only the bootstrap compiler
# runs under QEMU. Compile the matching sources into a native Linux ARM CLI.
RUN if [ "$(uname -m)" = aarch64 ]; then \
      dpkg --add-architecture amd64 && apt-get update \
      && apt-get install -y --no-install-recommends libc6:amd64 qemu-user clang lld \
      && curl -fsSL "https://codeload.github.com/silk-lang/silk/tar.gz/${REVISION}" -o source.tar.gz \
      && echo "${SOURCE_SHA256}  source.tar.gz" | sha256sum -c - \
      && mkdir /src && tar -xzf source.tar.gz --strip-components=1 -C /src \
      && cd /src \
      && printf 'pub const VERSION: str = "0.1.0-dev.%s+g%s"\npub const ID: str = "%s"\npub const COMMIT: str = "%s"\n' \
         "${VERSION%%-*}" "${VERSION#*-}" "$VERSION" "$REVISION" > compiler/src/lang/release.silk \
      && SILK_NO_LIBLLVM=1 qemu-x86_64 /opt/silk/bin/silk --stdlib stdlib --root compiler/src \
         --target=aarch64-unknown-linux-gnu --backend=llvm -O2 -o /tmp/silk compiler/src/main.silk \
      && mv /tmp/silk /opt/silk/bin/silk \
      && rm /opt/silk/lib/silk/libsilk-llvm.so /opt/silk/bin/silk-lsp /opt/silk/bin/silk-pkg; \
    fi

FROM debian:trixie-slim AS llvm-dev
RUN apt-get update && apt-get install -y --no-install-recommends clang lld \
 && rm -rf /var/lib/apt/lists/*
COPY --from=toolchain /opt/silk /opt/silk
ENV PATH="/opt/silk/bin:${PATH}"
RUN silk --version

FROM debian:trixie-slim AS llvm-app

FROM rust:1-slim-trixie AS calcit-builder
ARG CALCIT_VERSION=0.82.0
ARG CAPS_VERSION=0.3.3
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && case "$(uname -m)" in \
      aarch64) calcit_asset="calcit-linux-aarch64"; caps_asset="caps-linux-aarch64" ;; \
      x86_64)  calcit_asset="calcit"; caps_asset="caps" ;; \
      *)       calcit_asset=""; caps_asset="" ;; \
    esac \
 && if [ -n "$calcit_asset" ] && curl -fsSL "https://github.com/calcit-lang/calcit/releases/download/$CALCIT_VERSION/$calcit_asset" -o /usr/local/cargo/bin/calcit; then \
      chmod +x /usr/local/cargo/bin/calcit; \
    else \
      rm -f /usr/local/cargo/bin/calcit && cargo install calcit --version "$CALCIT_VERSION" --locked; \
    fi \
 && if [ -n "$caps_asset" ] && curl -fsSL "https://github.com/calcit-lang/caps/releases/download/$CAPS_VERSION/$caps_asset" -o /usr/local/cargo/bin/caps; then \
      chmod +x /usr/local/cargo/bin/caps; \
    else \
      rm -f /usr/local/cargo/bin/caps && cargo install calcit-caps --version "$CAPS_VERSION" --locked; \
    fi \
 && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS wasmtime
ARG WASMTIME_VERSION=v50.0.0
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl xz-utils \
 && mkdir /opt/wasmtime \
 && curl -fsSL "https://github.com/bytecodealliance/wasmtime/releases/download/$WASMTIME_VERSION/wasmtime-$WASMTIME_VERSION-$(uname -m)-linux.tar.xz" \
    | tar -xJ --strip-components=1 -C /opt/wasmtime \
 && test -x /opt/wasmtime/wasmtime \
 && apt-get purge -y --auto-remove ca-certificates curl xz-utils && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS wasi-dev
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates git \
 && rm -rf /var/lib/apt/lists/*
COPY --from=calcit-builder /usr/local/cargo/bin/calcit /usr/local/bin/calcit
COPY --from=calcit-builder /usr/local/cargo/bin/caps /usr/local/bin/caps
COPY --from=wasmtime /opt/wasmtime/wasmtime /opt/wasmtime/wasmtime
ENV PATH=/opt/wasmtime:/usr/local/bin:/usr/bin:/bin

FROM debian:trixie-slim AS wasi-app
COPY --from=wasmtime /opt/wasmtime/wasmtime /opt/wasmtime/wasmtime
ENV PATH=/opt/wasmtime:/usr/local/bin:/usr/bin:/bin

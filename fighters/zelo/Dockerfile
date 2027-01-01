FROM debian:trixie-slim AS bootstrap
ARG VERSION=v0.5.5
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates clang curl libc6-dev \
 && mkdir -p /usr/lib/llvm-19/lib /src /opt/zelo/bin \
 && ln -sf "$(find /usr/lib -name 'libLLVM*.so*' | head -n 1)" /usr/lib/llvm-19/lib/libLLVM.so \
 && (test -x /usr/bin/cc || ln -sf /usr/bin/clang /usr/bin/cc) \
 && curl -fsSL "https://github.com/karosLi/zelo/archive/refs/tags/${VERSION}.tar.gz" \
    | tar -xz --strip-components=1 -C /src \
 && cd /src && sh bootstrap/bootstrap.sh \
 && cp /src/build/zeloc /opt/zelo/bin/zeloc \
 && cp -R /src/std /opt/zelo/std \
 && /opt/zelo/bin/zeloc --version

FROM debian:trixie-slim AS zelo-dev
RUN apt-get update && apt-get install -y --no-install-recommends libllvm19 lld-19 libc6-dev \
 && mkdir -p /usr/lib/llvm-19/lib \
 && ln -sf "$(find /usr/lib -name 'libLLVM*.so*' | head -n 1)" /usr/lib/llvm-19/lib/libLLVM.so \
 && (test -x /usr/bin/ld.lld || ln -sf /usr/bin/ld.lld-19 /usr/bin/ld.lld) \
 && rm -rf /var/lib/apt/lists/*
COPY --from=bootstrap /opt/zelo /opt/zelo
ENV PATH=/opt/zelo/bin:/usr/local/bin:/usr/bin:/bin
RUN printf 'fn main() -> i64 { 0 }\n' > /tmp/h.zl \
 && zeloc build --release --no-cache /tmp/h.zl -o /tmp/h && /tmp/h \
 && rm -rf /tmp/h /tmp/h.zl /tmp/zelo_cache*

FROM debian:trixie-slim AS zelo-app

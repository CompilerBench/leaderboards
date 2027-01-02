FROM debian:trixie-slim AS toolchain
ARG VERSION=v0.0.17
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && mkdir /opt/hd && curl -fsSL "https://github.com/HerringtonDarkholme/hd-lang/releases/download/$VERSION/hd-$(uname -m)-unknown-linux-gnu.tar.gz" | tar -xz -C /opt/hd \
 && test -x /opt/hd/hd \
 && apt-get purge -y --auto-remove ca-certificates curl && rm -rf /var/lib/apt/lists/*
ENV PATH=/opt/hd:/usr/local/bin:/usr/bin:/bin

# Once per machine, hd compiles the parts of its standard library that every program needs, and keeps
# them in ~/.cache/hd. A hello world does that here, so the cache holds nothing of this project.
FROM toolchain AS hello
WORKDIR /hello
COPY <<'EOF' hd.toml
[package]
name = "hello"

[capabilities]
Console = true
EOF
COPY <<'EOF' src/main.hd
pub fn main() -> void $ Console:
    println("Hello, world!")

tests:
    use std.testing.assert_equal

    it("adds"):
        assert_equal(1 + 1, 2)
EOF
RUN hd build && hd test

FROM toolchain AS hd-dev
# hd fetches packages with git, over HTTPS.
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates git && rm -rf /var/lib/apt/lists/*
COPY --from=hello /root/.cache/hd /root/.cache/hd

FROM debian:trixie-slim AS hd-app
COPY --from=toolchain /opt/hd /opt/hd
ENV PATH=/opt/hd:/usr/local/bin:/usr/bin:/bin

# The release driver emits the compiler object once. Only this bootstrap
# step uses emulation on arm64. Both measured builds and programs are native.
FROM debian:trixie-slim AS bootstrap
RUN dpkg --add-architecture amd64 && apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl libllvm19:amd64 \
 && if [ "$(dpkg --print-architecture)" = arm64 ]; then apt-get install -y --no-install-recommends qemu-user; fi
WORKDIR /src
RUN curl -fsSL https://codeload.github.com/QWERTZISM/Nox/tar.gz/136eb0b164711698de4cab975ca89e345c790f4c -o /tmp/source.tar.gz \
 && echo '444a2af46eb3ff06c4b86e9e532bf44f2888455e3a3091c93e4a7afe330964e5  /tmp/source.tar.gz' | sha256sum -c - \
 && tar -xzf /tmp/source.tar.gz --strip-components=1
RUN curl -fsSL https://github.com/QWERTZISM/Nox/releases/download/v0.122.2/nxc-linux-x86_64 -o /tmp/driver \
 && echo 'f22bfcb81cefb727dd8006e0e9874920b3b39a836d6d22e7445b963f40a870bf  /tmp/driver' | sha256sum -c - \
 && chmod +x /tmp/driver \
 && case "$(dpkg --print-architecture)" in \
      arm64) qemu-x86_64 /tmp/driver obj compiler.nx --target aarch64 -o bootstrap/stage2.o ;; \
      amd64) /tmp/driver obj compiler.nx -o bootstrap/stage2.o ;; \
      *) exit 1 ;; \
    esac

FROM debian:trixie-slim AS compiler
RUN apt-get update && apt-get install -y --no-install-recommends make gcc libc6-dev libllvm19 libssl-dev libsqlite3-dev libargon2-dev libbz2-dev liblzma-dev zlib1g-dev libbrotli-dev libzstd-dev
COPY --from=bootstrap /src /src
WORKDIR /src
RUN make -o bootstrap/stage2.o nxc-self std/host.o std/nx_host.o && strip nxc-self

FROM debian:trixie-slim AS llvm-dev
RUN apt-get update && apt-get install -y --no-install-recommends gcc libc6-dev libllvm19 libssl-dev libsqlite3-dev libbz2-dev liblzma-dev zlib1g-dev
COPY --from=compiler /src/nxc-self /opt/nox/nxc-self
COPY --from=compiler /src/std /opt/nox/std
COPY --from=compiler /src/LICENSE /src/NOTICE /opt/nox/
ENV PATH="/opt/nox:$PATH"
RUN nxc-self --version

FROM debian:trixie-slim AS llvm-app

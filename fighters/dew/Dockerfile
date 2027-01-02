FROM debian:trixie-slim AS toolchain
ARG VERSION=v0.9.0
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && mkdir /opt/dewdrop \
 && curl -fsSL --retry 3 "https://github.com/dewdrop-org/dewdrop/releases/download/$VERSION/dewdrop-linux-$(uname -m).tar.gz" \
    | tar -xz --strip-components=1 -C /opt/dewdrop

FROM debian:trixie-slim AS dew-dev
COPY --from=toolchain /opt/dewdrop /opt/dewdrop
ENV PATH=/opt/dewdrop:/usr/local/bin:/usr/bin:/bin

FROM debian:trixie-slim AS dew-app

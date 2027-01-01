FROM debian:trixie-slim AS foundation-dev
ARG VERSION=1.7.11
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl gcc git libc6-dev \
 && target="linux-$(uname -m)" \
 && tarball="foundation-${VERSION}-${target}.tar.gz" \
 && base="https://github.com/mirkobrombin/foundation-lang/releases/download/v${VERSION}" \
 && curl -fsSLO "${base}/${tarball}" \
 && curl -fsSLO "${base}/${tarball}.sha256" \
 && sha256sum -c "${tarball}.sha256" \
 && mkdir -p /opt/foundation \
 && tar -xzf "${tarball}" -C /opt/foundation --strip-components=1 \
 && ln -s /opt/foundation/bin/foundation /opt/foundation/bin/foundationc /usr/local/bin/ \
 && rm -f "${tarball}" "${tarball}.sha256" \
 && foundationc version \
 && apt-get purge -y --auto-remove curl && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS foundation-app

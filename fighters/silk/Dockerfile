FROM debian:trixie-slim AS toolchain
ARG VERSION=14046-8b83a55afb99
ARG SHA256=5b627f367bd3448a62e363fedd651d8f210f61f6a89d261ba05c8472256ee6a5
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && curl -fsSL "https://releases.silklang.org/${VERSION}/silk-linux-x86_64.tar.gz" -o silk.tar.gz \
 && echo "${SHA256}  silk.tar.gz" | sha256sum -c - \
 && mkdir /opt/silk && tar -xzf silk.tar.gz -C /opt/silk

FROM debian:trixie-slim AS direct-dev
COPY --from=toolchain /opt/silk /opt/silk
ENV PATH="/opt/silk/bin:${PATH}"
RUN silk --version

FROM debian:trixie-slim AS direct-app

FROM debian:trixie-slim AS toolchain
ARG H_VERSION=0.5.6
ARG HV_VERSION=0.1.3
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl libstdc++6 libtinfo6 zlib1g \
 && arch="$(uname -m)" \
 && case "$arch" in x86_64|amd64) target=x86_64 ;; aarch64|arm64) target=aarch64 ;; *) echo "unsupported arch: $arch" >&2; exit 1 ;; esac \
 && h_tar="h-${H_VERSION}-linux-${target}.tar.gz" \
 && h_base="https://github.com/hlangdev/h-lang/releases/download/v${H_VERSION}" \
 && curl -fsSLO "${h_base}/${h_tar}" \
 && curl -fsSL "${h_base}/SHA256SUMS.txt" -o h.sha256 \
 && grep "  ${h_tar}\$" h.sha256 | sha256sum -c - \
 && tar -xzf "${h_tar}" --strip-components=1 -C /usr/local \
    "h-${H_VERSION}-linux-${target}/bin/hlc" \
    "h-${H_VERSION}-linux-${target}/share/h" \
 && hv_tar="hv-${HV_VERSION}-linux-${target}.tar.gz" \
 && hv_base="https://github.com/hlangdev/hv-lang/releases/download/v${HV_VERSION}" \
 && curl -fsSLO "${hv_base}/${hv_tar}" \
 && curl -fsSL "${hv_base}/SHA256SUMS.txt" -o hv.sha256 \
 && grep "  ${hv_tar}\$" hv.sha256 | sha256sum -c - \
 && tar -xzf "${hv_tar}" --strip-components=1 -C /usr/local \
    "hv-${HV_VERSION}-linux-${target}/bin/hvc" \
    "hv-${HV_VERSION}-linux-${target}/share/hv-lang" \
 && chmod +x /usr/local/bin/hlc /usr/local/bin/hvc \
 && /usr/local/bin/hlc --version \
 && /usr/local/bin/hvc --version

FROM debian:trixie-slim AS hvc-dev
RUN apt-get update && apt-get install -y --no-install-recommends gcc libc6-dev libstdc++6 libtinfo6 zlib1g && rm -rf /var/lib/apt/lists/*
COPY --from=toolchain /usr/local/bin/hlc /usr/local/bin/hlc
COPY --from=toolchain /usr/local/bin/hvc /usr/local/bin/hvc
COPY --from=toolchain /usr/local/share/h /usr/local/share/h
COPY --from=toolchain /usr/local/share/hv-lang /usr/local/share/hv-lang

FROM debian:trixie-slim AS hvc-app

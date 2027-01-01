FROM debian:trixie-slim AS toolchain
ARG REV=c5919fe0c15dc6a1bff73ccd86cbce54cb7d78dd
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl gzip \
 && case "$(uname -m)" in \
      x86_64|amd64) target=linux-x64; sha=a6c0e9f0a96b7c266a3ff54e6b9858b8ae54595d2936422214264f36d06da800 ;; \
      aarch64|arm64) target=linux-arm64; sha=50067718812d9129f706c771712ebe3cf230d264e17e3661e5db3af5a7c6db33 ;; \
      *) exit 1 ;; \
    esac \
 && base="https://raw.githubusercontent.com/yetone/ichor/$REV" \
 && curl -fsSL "$base/bootstrap/ichor_stage0.$target.gz" -o /tmp/ichor.gz \
 && echo "$sha  /tmp/ichor.gz" | sha256sum -c - \
 && gzip -dc /tmp/ichor.gz > /usr/local/bin/ichor \
 && chmod +x /usr/local/bin/ichor \
 && mkdir -p /usr/local/runtime /usr/local/std \
 && curl -fsSL "$base/runtime/runtime.ichor" -o /usr/local/runtime/runtime.ichor \
 && curl -fsSL "$base/std/regex.ichor" -o /usr/local/std/regex.ichor \
 && echo "b103033641faddfb9a9aa1c3ca2bab9227c0f11b0796c7ab474b72c49e965313  /usr/local/runtime/runtime.ichor" | sha256sum -c - \
 && echo "621c3ecdf8ddd52b876bf32f060426e455da720a629da92f13ba71733c1ebb79  /usr/local/std/regex.ichor" | sha256sum -c - \
 && ichor --version

FROM debian:trixie-slim AS ichor-dev
COPY --from=toolchain /usr/local/ /usr/local/

FROM debian:trixie-slim AS ichor-app

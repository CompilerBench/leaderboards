# Debian supplies GHC and matching binary libraries. Nothing here builds the project.
FROM debian:trixie-slim AS ghc-dev
RUN apt-get update && apt-get install -y --no-install-recommends \
      ghc libghc-aeson-dev libghc-base64-bytestring-dev libghc-cassava-dev \
      libghc-cryptohash-sha256-dev libghc-hunit-dev libghc-psqueues-dev \
      libghc-regex-tdfa-dev libghc-unordered-containers-dev libghc-vector-dev \
 && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS ghc-app
RUN apt-get update && apt-get install -y --no-install-recommends libffi8 libgmp10 libnuma1 \
 && rm -rf /var/lib/apt/lists/*

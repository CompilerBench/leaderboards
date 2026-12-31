# Every stage starts from the same empty Linux image, so what a stage adds is what Assembly needs.
FROM debian:trixie-slim AS gas-dev
RUN apt-get update && apt-get install -y --no-install-recommends binutils gcc make libc6-dev libcjson-dev libgmp-dev libssl-dev && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS gas-app
RUN apt-get update && apt-get install -y --no-install-recommends libcjson1 libgmp10 libssl3t64 && rm -rf /var/lib/apt/lists/*

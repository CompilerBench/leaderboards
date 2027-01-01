# Every stage starts from the same empty Linux image, so what a stage adds is what C++ needs.
FROM debian:trixie-slim AS libraries
RUN apt-get update && apt-get install -y --no-install-recommends make mold libc6-dev libgmp-dev libgtest-dev libssl-dev nlohmann-json3-dev

# GCC brings its standard library and the sanitizers along.
FROM libraries AS gcc-dev
RUN apt-get install -y --no-install-recommends g++ && rm -rf /var/lib/apt/lists/*

# Clang uses GCC's standard library, and keeps the sanitizers in libclang-rt-dev.
FROM libraries AS clang-dev
RUN apt-get install -y --no-install-recommends clang libclang-rt-dev && rm -rf /var/lib/apt/lists/*

FROM debian:trixie-slim AS gcc-app
RUN apt-get update && apt-get install -y --no-install-recommends libgmpxx4ldbl libssl3t64 libstdc++6 && rm -rf /var/lib/apt/lists/*

FROM gcc-app AS clang-app

FROM debian:trixie-slim AS bootstrap
ARG VERSION=v0.6.1
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates clang-19 lld-19 llvm-19-dev zlib1g-dev libzstd-dev curl libc6-dev \
 && mkdir -p /usr/lib/llvm-19/lib /src /opt/zelo/bin /opt/zelo/lib \
 && ln -sf "$(find /usr/lib -name 'libLLVM*.so*' | head -n 1)" /usr/lib/llvm-19/lib/libLLVM.so \
 && (test -x /usr/bin/clang || ln -sf /usr/bin/clang-19 /usr/bin/clang) \
 && (test -x /usr/bin/cc || ln -sf /usr/bin/clang /usr/bin/cc) \
 && (test -x /usr/bin/ld.lld || ln -sf /usr/bin/ld.lld-19 /usr/bin/ld.lld) \
 && curl -fsSL "https://github.com/karosLi/zelo/archive/refs/tags/${VERSION}.tar.gz" \
    | tar -xz --strip-components=1 -C /src \
 && cd /src && sh bootstrap/bootstrap.sh \
 && cp /src/build/zeloc /opt/zelo/bin/zeloc \
 && cp -R /src/std /opt/zelo/std \
 && /opt/zelo/bin/zeloc build --emit-nolibc-obj --target linux-arm64 -o /opt/zelo/lib/nolibc_aarch64.o \
 && printf '{\n  global:\n    LLVMInitializeAArch64TargetInfo;\n    LLVMInitializeAArch64Target;\n    LLVMInitializeAArch64TargetMC;\n    LLVMInitializeAArch64AsmPrinter;\n    LLVMInitializeAArch64AsmParser;\n    LLVMContextCreate;\n    LLVMContextDispose;\n    LLVMCreateMemoryBufferWithMemoryRangeCopy;\n    LLVMGetBufferStart;\n    LLVMGetBufferSize;\n    LLVMDisposeMemoryBuffer;\n    LLVMTargetMachineEmitToMemoryBuffer;\n    LLVMParseIRInContext;\n    LLVMDisposeModule;\n    LLVMDisposeMessage;\n    LLVMGetDefaultTargetTriple;\n    LLVMGetHostCPUName;\n    LLVMGetHostCPUFeatures;\n    LLVMGetTargetFromTriple;\n    LLVMCreateTargetMachine;\n    LLVMDisposeTargetMachine;\n    LLVMCreatePassBuilderOptions;\n    LLVMDisposePassBuilderOptions;\n    LLVMRunPasses;\n    LLVMGetErrorMessage;\n    LLVMDisposeErrorMessage;\n    LLVMTargetMachineEmitToFile;\n    LLVMSetTarget;\n  local: *;\n};\n' > /tmp/llvm_zelo.map \
 && SYMS="$(sed -n 's/^    \(LLVM[^;]*\);/-Wl,-u,\1/p' /tmp/llvm_zelo.map | tr '\n' ' ')" \
 && clang++-19 -shared -fPIC -fuse-ld=lld \
    -static-libstdc++ -static-libgcc \
    -Wl,--version-script=/tmp/llvm_zelo.map \
    -Wl,--gc-sections -Wl,--icf=all -s \
    $SYMS \
    $(llvm-config-19 --link-static --libfiles core irreader passes aarch64codegen aarch64asmparser aarch64desc aarch64info aarch64utils) \
    -Wl,-z,defs -lpthread -ldl -lm -lz -lzstd \
    -o /opt/zelo/lib/libLLVM-zelo.so \
 && nm -D --defined-only /opt/zelo/lib/libLLVM-zelo.so | grep -q " LLVMContextCreate$" \
 && nm -D --defined-only /opt/zelo/lib/libLLVM-zelo.so | grep -q " LLVMInitializeAArch64Target$" \
 && rm -f /tmp/llvm_zelo.map \
 && /opt/zelo/bin/zeloc --version

FROM debian:trixie-slim AS zelo-dev
COPY --from=bootstrap /opt/zelo /opt/zelo
ENV PATH=/opt/zelo/bin:/usr/local/bin:/usr/bin:/bin
RUN LDD_OUT="$(ldd /opt/zelo/lib/libLLVM-zelo.so)" && (! printf '%s\n' "$LDD_OUT" | grep -q "not found") \
 && printf 'use std.io\nuse std.fs\nuse std.str\nuse std.collections as col\nuse std.sort\nuse std.crypto\nuse std.json\nuse std.regex\nuse std.bigint\nuse std.datetime\nuse std.csv\nuse std.enc\nfn main() -> i64 { var h = col.heap_new<i64>(); h.push(0); h.pop_or(0) }\n' > /tmp/zstd_w.zl \
 && zeloc build --dev --no-c-runtime /tmp/zstd_w.zl -o /tmp/zstd_w \
 && rm -rf /tmp/zstd_w /tmp/zstd_w.zl /tmp/zelo_cache_v31/bin_* /tmp/zelo_cache_v31/man_* /tmp/zelo_cache_v31/sl_* /tmp/zelo_cache_v31/smap_* /tmp/zelo_cache_v31/tbin_* \
 && (for f in /tmp/zelo_cache_v31/ms_*.o; do grep -qa zl_main "$f" && rm -f "$f"; done; true) \
 && mkdir -p /tmp/zsm \
 && printf 'fn a() -> i64 { 1 }\n' > /tmp/zsm/a.zl \
 && printf 'fn b() -> i64 { 2 }\n' > /tmp/zsm/b.zl \
 && printf 'use ./a as a\nuse ./b as b\nfn main() -> i64 { a.a() + b.b() - 3 }\n' > /tmp/zsm/m.zl \
 && printf 'use ./a as a\nuse ./b as b\nfn test_ab() { assert(a.a() + b.b() == 3) }\n' > /tmp/zsm/t.zl \
 && ZELO_CACHE_DIR=/tmp/zsm_c zeloc build --release --no-c-runtime --no-cache /tmp/zsm/m.zl -o /tmp/zsm/mr && /tmp/zsm/mr \
 && ZELO_CACHE_DIR=/tmp/zsm_c zeloc build --dev --no-c-runtime --with-tests /tmp/zsm/t.zl /tmp/zsm/m.zl -o /tmp/zsm/md && /tmp/zsm/md \
 && ZELO_CACHE_DIR=/tmp/zsm_c zeloc test --dev --bin /tmp/zsm/md /tmp/zsm/t.zl \
 && printf 'use ./a as a\nuse ./b as b\nfn test_ab() { assert(a.a() + b.b() == 99) }\n' > /tmp/zsm/t.zl \
 && (! ZELO_CACHE_DIR=/tmp/zsm_c zeloc test --dev --bin /tmp/zsm/md /tmp/zsm/t.zl) \
 && rm -rf /tmp/zsm /tmp/zsm_c

FROM debian:trixie-slim AS zelo-app

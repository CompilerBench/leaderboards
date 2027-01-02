# There is no release of Goose for Linux on ARM yet, so this builds it, and the two C compilers it
# works with: TinyCC, which comes with Goose, for the edit loop, and GCC for the release. All of them
# use musl. Only what a build runs goes into the image: the preprocessor and compiler for C, the
# assembler, the linker, and the headers and libraries.
FROM debian:trixie-slim AS toolchain
ARG REV=76077934
RUN apt-get update && apt-get install -y --no-install-recommends \
        ca-certificates cmake curl g++ musl-tools ninja-build
WORKDIR /goose
RUN curl -fsSL --retry 3 "https://github.com/aardappel/goose/archive/$REV.tar.gz" | tar -xz --strip-components=1 \
 && cmake -G Ninja -B build -DCMAKE_BUILD_TYPE=Release -DCMAKE_EXE_LINKER_FLAGS="-static -s" -DCMAKE_INSTALL_PREFIX=/kit/usr/local \
        -DCMAKE_INSTALL_LIBDIR=lib -DGOOSE_VERSION="$REV" \
 && cmake --build build && cmake --install build
RUN arch="$(uname -m)" && tcc=/usr/local/lib/goose/tcclib && mkdir config \
 && printf '#define %s\n' 'TCC_VERSION "0.9.28rc"' 'CONFIG_TCC_PREDEFS 0' 'CONFIG_TCC_BACKTRACE 0' \
        'CONFIG_TCC_BCHECK 0' "CONFIG_TCCDIR \"$tcc\"" "CONFIG_TCC_CRTPREFIX \"/usr/lib/$arch-linux-musl\"" \
        "CONFIG_TCC_LIBPATHS \"{B}:/usr/lib/$arch-linux-musl\"" \
        "CONFIG_TCC_SYSINCLUDEPATHS \"/usr/include/$arch-linux-musl:{B}/include\"" > config/config.h \
 && musl-gcc -O2 -static -s -w -DONE_SOURCE=1 -Iconfig -Ithird_party/tinycc \
        -o /kit/usr/local/bin/tcc third_party/tinycc/tcc.c \
 && /kit/usr/local/bin/goose --emit-runtime runtime.c \
 && /kit/usr/local/bin/tcc -B/kit$tcc -c -o /kit/usr/local/lib/goose/runtime.o runtime.c
RUN arch="$(uname -m)-linux" && gcc="$(dirname "$(gcc -print-libgcc-file-name)")" \
 && exec="$(dirname "$(gcc -print-prog-name=cc1)")" \
 && set -- "$exec/cc1" "$exec/collect2" "$exec/liblto_plugin.so" /usr/bin/as /usr/bin/ld \
 && cp -L --parents "$@" "/usr/bin/$arch-gnu-gcc" /usr/bin/musl-gcc "$gcc"/crtbegin*.o "$gcc"/crtend*.o \
        "$gcc/libgcc.a" "$gcc/libgcc_eh.a" /kit \
 && cp -L --parents $(ldd "$@" | grep -o '/lib/[^ ]*' | grep -v 'ld-linux\|/lib[cmz]\.so\|/libzstd' \
        | sort -u | sed 's,^,/usr,') /kit \
 && cp -r --parents "$gcc/include" "/usr/lib/$arch-musl" "/usr/include/$arch-musl" /kit

FROM debian:trixie-slim AS goose-dev
COPY --from=toolchain /kit /

FROM debian:trixie-slim AS goose-app

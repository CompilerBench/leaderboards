FROM debian:trixie-slim AS toolchain
ARG VERSION=0.17.1
RUN apt-get update && apt-get install -y --no-install-recommends make ca-certificates curl xz-utils \
 && mkdir /opt/zig && curl -fsSL "https://ziglang.org/download/$VERSION/zig-$(uname -m)-linux-$VERSION.tar.xz" | tar -xJ --strip-components=1 -C /opt/zig \
 && ln -s /opt/zig/zig /usr/local/bin/zig \
 && apt-get purge -y --auto-remove ca-certificates curl xz-utils && rm -rf /var/lib/apt/lists/*

# Warm Zig's global cache (compiler_rt) once with a standalone hello world, never this project.
FROM toolchain AS hello
WORKDIR /hello
COPY <<'EOF' main.zig
const std = @import("std");
pub const std_options: std.Options = .{ .enable_segfault_handler = false, .signal_stack_size = null };
pub const std_options_debug_threaded_io: ?*std.Io.Threaded = null;
pub const std_options_debug_io: std.Io = .failing;
pub fn main() void {
    _ = std.os.linux.write(1, "hi\n", 3);
}
EOF
RUN zig build-exe -fsingle-threaded -fstrip -fno-ubsan-rt main.zig && ./main \
 && zig build-exe -OReleaseFast -fsingle-threaded -fstrip -fno-ubsan-rt -femit-bin=rel main.zig && ./rel

FROM toolchain AS zig-dev
COPY --from=hello /root/.cache/zig /root/.cache/zig

FROM debian:trixie-slim AS zig-app

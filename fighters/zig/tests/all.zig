const std = @import("std");
const linux = std.os.linux;
const m = @import("m");

pub const panic = @import("panic.zig").panic;
pub const std_options: std.Options = .{
    .enable_segfault_handler = false,
    .signal_stack_size = null,
};
pub const std_options_debug_threaded_io: ?*std.Io.Threaded = null;
pub const std_options_debug_io: std.Io = .failing;

pub export var arena_live: usize = 0;

extern fn run_base64(u32, u32, u32) u32;
extern fn run_bigint(u32, u32, u32) u32;
extern fn run_csv(u32, u32, u32) u32;
extern fn run_dates(u32, u32, u32) u32;
extern fn run_digest(u32, u32, u32) u32;
extern fn run_files(u32, u32, u32) u32;
extern fn run_json(u32, u32, u32) u32;
extern fn run_life(u32, u32, u32) u32;
extern fn run_lru(u32, u32, u32) u32;
extern fn run_markdown(u32, u32, u32) u32;
extern fn run_matrix(u32, u32, u32) u32;
extern fn run_mix(u32, u32, u32) u32;
extern fn run_nbody(u32, u32, u32) u32;
extern fn run_parse(u32, u32, u32) u32;
extern fn run_regex(u32, u32, u32) u32;
extern fn run_route(u32, u32, u32) u32;
extern fn run_shapes(u32, u32, u32) u32;
extern fn run_sieve(u32, u32, u32) u32;
extern fn run_snapshots(u32, u32, u32) u32;
extern fn run_sort(u32, u32, u32) u32;
extern fn run_squeeze(u32, u32, u32) u32;
extern fn run_trees(u32, u32, u32) u32;
extern fn run_vm(u32, u32, u32) u32;
extern fn run_words(u32, u32, u32) u32;

extern fn tst_base64() bool;
extern fn tst_bigint() bool;
extern fn tst_csv() bool;
extern fn tst_dates() bool;
extern fn tst_digest() bool;
extern fn tst_files() bool;
extern fn tst_json() bool;
extern fn tst_life() bool;
extern fn tst_lru() bool;
extern fn tst_markdown() bool;
extern fn tst_matrix() bool;
extern fn tst_mix() bool;
extern fn tst_nbody() bool;
extern fn tst_parse() bool;
extern fn tst_regex() bool;
extern fn tst_route() bool;
extern fn tst_shapes() bool;
extern fn tst_sieve() bool;
extern fn tst_snapshots() bool;
extern fn tst_sort() bool;
extern fn tst_squeeze() bool;
extern fn tst_trees() bool;
extern fn tst_vm() bool;
extern fn tst_words() bool;

const jobs = .{
    .{ "base64", run_base64, tst_base64 },
    .{ "bigint", run_bigint, tst_bigint },
    .{ "csv", run_csv, tst_csv },
    .{ "dates", run_dates, tst_dates },
    .{ "digest", run_digest, tst_digest },
    .{ "files", run_files, tst_files },
    .{ "json", run_json, tst_json },
    .{ "life", run_life, tst_life },
    .{ "lru", run_lru, tst_lru },
    .{ "markdown", run_markdown, tst_markdown },
    .{ "matrix", run_matrix, tst_matrix },
    .{ "mix", run_mix, tst_mix },
    .{ "nbody", run_nbody, tst_nbody },
    .{ "parse", run_parse, tst_parse },
    .{ "regex", run_regex, tst_regex },
    .{ "route", run_route, tst_route },
    .{ "shapes", run_shapes, tst_shapes },
    .{ "sieve", run_sieve, tst_sieve },
    .{ "snapshots", run_snapshots, tst_snapshots },
    .{ "sort", run_sort, tst_sort },
    .{ "squeeze", run_squeeze, tst_squeeze },
    .{ "trees", run_trees, tst_trees },
    .{ "vm", run_vm, tst_vm },
    .{ "words", run_words, tst_words },
};

fn dispatch(name: []const u8, n: [3]u32) u32 {
    inline for (jobs) |e| {
        if (std.mem.eql(u8, name, e[0])) return e[1](n[0], n[1], n[2]);
    }
    linux.exit_group(1);
}

pub fn main(init: std.process.Init.Minimal) void {
    var args = init.args.iterate();
    _ = args.next();
    if (args.next()) |arg| {
        if (std.mem.eql(u8, arg, "--test")) {
            inline for (jobs) |e| {
                if (!e[2]()) linux.exit_group(1);
            }
            if (arena_live != 0) linux.exit_group(1);
            return;
        }
    }
    m.serve(dispatch);
}

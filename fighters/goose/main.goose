import os;
import jobs.base64;
import jobs.bigint;
import jobs.csv;
import jobs.dates;
import jobs.digest;
import jobs.files;
import jobs.json;
import jobs.life;
import jobs.lru;
import jobs.markdown;
import jobs.matrix;
import jobs.mix;
import jobs.nbody;
import jobs.parse;
import jobs.regex;
import jobs.route;
import jobs.shapes;
import jobs.sieve;
import jobs.snapshots;
import jobs.sort;
import jobs.squeeze;
import jobs.trees;
import jobs.vm;
import jobs.words;

// The answer to a question such as `life 2774813107 16 4`. The loop makes one
// copy of its body per job, each calling the `run` of that job's file.
fn answer(question: u8[:]) -> u32 {
    let parts = words(question);
    let numbers = parts[1..].map() { parse_int(it) as! u32 };
    var dice = Dice { x: numbers[0], n: numbers[1], rounds: numbers.last() };
    const for <N, J> in variants<Job> { if parts[0] == N { return run(J, dice); } }
    abort("no such job");
}

fn serve() {
    loop {
        var line: u8[>..] = [];
        if !read_line(line) { return; }
        var out: u8[>..] = [];
        out.format_uint(answer(line), 16, 8, '0');
        print(out);
        flush_stdout();
    }
}

fn main() { serve(); }

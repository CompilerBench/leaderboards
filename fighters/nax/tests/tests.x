mod tests

import arena.jobs
import libc

int failed = 0

fn expect(string question, jobs.num want) {
    [u8;64] line = []
    libc.memcpy(&line as anyptr, question.to_cstr() as anyptr, question.len() as u64)
    var got = jobs.answer(&line as libc.cstr)
    if got != want {
        println(question, 'gives', got, 'and not', want)
        failed += 1
    }
}

macro run(...[ident] jobs) -> {
    [syntax_t] lines = []
    for job in jobs { lines.push(quote { $job() }) }
    return lines
}

// The debug build is the program with its tests in it, so that both are compiled only once. TEST=1 runs them.
fn main() {
    if libc.getenv('TEST'.to_cstr()) == null { return jobs.main() }
    @run(mix, nbody, matrix, sieve, sort, words, route, life, trees, shapes, lru, snapshots, parse, vm, markdown, squeeze, regex, bigint, json, digest, csv, base64, dates, files)
    libc.exit(failed as i32)
}

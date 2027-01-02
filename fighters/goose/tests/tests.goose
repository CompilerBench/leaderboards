import main from "..";
import .base64;
import .bigint;
import .csv;
import .dates;
import .digest;
import .files;
import .json;
import .life;
import .lru;
import .markdown;
import .matrix;
import .mix;
import .nbody;
import .parse;
import .regex;
import .route;
import .shapes;
import .sieve;
import .snapshots;
import .sort;
import .squeeze;
import .trees;
import .vm;
import .words;

// The debug build is the program with its tests in it, so that both are
// compiled only once. TEST=1 runs them.
fn main() {
    var unused: u8[>..] = [];
    if !env("TEST", unused) { serve(); return; }
    const for <_, J> in variants<Job> { test(J); }
    exit(if failed > 0 { 1 } else { 0 });
}

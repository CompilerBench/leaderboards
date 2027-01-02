import .expect;

fn test(_: Job.digest) {
    expect("digest 1 100 3", 0x096af1d8);
    expect("digest 9 100 3", 0x26031f4c);
    expect("digest 2026 100 3", 0xe3742221);
}

import .expect;

fn test(_: Job.sieve) {
    expect("sieve 1 1000", 0x0e64703d);
    expect("sieve 9 1000", 0xbe299b54);
    expect("sieve 2026 1000", 0x6be20e43);
}

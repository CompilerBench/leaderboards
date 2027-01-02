import .expect;

fn test(_: Job.matrix) {
    expect("matrix 1 8", 0x1937b450);
    expect("matrix 9 8", 0x3716b440);
    expect("matrix 2026 8", 0x26c7cb53);
}

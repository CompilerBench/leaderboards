import .expect;

fn test(_: Job.nbody) {
    expect("nbody 1 10", 0x00347cb1);
    expect("nbody 9 10", 0x0034cda5);
    expect("nbody 2026 10", 0x0037d10c);
}

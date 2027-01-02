import .expect;

fn test(_: Job.trees) {
    expect("trees 1 4 2", 0x1675ebf7);
    expect("trees 9 4 2", 0x176ad8af);
    expect("trees 2026 4 2", 0xa72148fc);
}

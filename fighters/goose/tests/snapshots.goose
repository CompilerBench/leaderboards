import .expect;

fn test(_: Job.snapshots) {
    expect("snapshots 1 50", 0xe171b969);
    expect("snapshots 9 50", 0x099ec980);
    expect("snapshots 2026 50", 0x1c7081bd);
}

import .expect;

fn test(_: Job.route) {
    expect("route 1 50", 0x0121baa8);
    expect("route 9 50", 0x40d3c8e8);
    expect("route 2026 50", 0x5f766293);
}

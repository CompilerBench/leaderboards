import .expect;

fn test(_: Job.shapes) {
    expect("shapes 1 2000", 0xe1c9c808);
    expect("shapes 9 2000", 0xf7de4a34);
    expect("shapes 2026 2000", 0x76c67dff);
}

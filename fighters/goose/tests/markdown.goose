import .expect;

fn test(_: Job.markdown) {
    expect("markdown 1 40", 0xadd0e289);
    expect("markdown 9 40", 0xcea4829b);
    expect("markdown 2026 40", 0x2030048c);
}

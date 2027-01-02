import .expect;

fn test(_: Job.sort) {
    expect("sort 1 100", 0x4469fb69);
    expect("sort 9 100", 0xf1ab87d8);
    expect("sort 2026 100", 0xd0eca2f6);
}

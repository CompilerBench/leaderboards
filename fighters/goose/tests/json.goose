import .expect;

fn test(_: Job.json) {
    expect("json 1 20", 0xf791ede3);
    expect("json 9 20", 0x3b2fa895);
    expect("json 2026 20", 0x23ed4cba);
}

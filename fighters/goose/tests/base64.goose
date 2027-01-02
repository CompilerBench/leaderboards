import .expect;

fn test(_: Job.base64) {
    expect("base64 1 100", 0x591991d7);
    expect("base64 9 100", 0xf282c169);
    expect("base64 2026 100", 0x0cf7e580);
}

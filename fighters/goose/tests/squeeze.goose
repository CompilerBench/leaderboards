import .expect;

fn test(_: Job.squeeze) {
    expect("squeeze 1 200", 0x49bb9b88);
    expect("squeeze 9 200", 0x5bc7375a);
    expect("squeeze 2026 200", 0x42df79ba);
}

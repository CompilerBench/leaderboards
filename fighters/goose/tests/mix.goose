import .expect;

fn test(_: Job.mix) {
    expect("mix 1 50", 0x18d7f22c);
    expect("mix 9 50", 0xa3033a3c);
    expect("mix 2026 50", 0x8ba33c0d);
}

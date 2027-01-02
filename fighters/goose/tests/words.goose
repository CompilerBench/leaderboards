import .expect;

fn test(_: Job.words) {
    expect("words 1 100", 0x2cf3dbba);
    expect("words 9 100", 0xb3284208);
    expect("words 2026 100", 0xd96834a6);
}

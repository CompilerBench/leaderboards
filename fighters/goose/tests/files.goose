import .expect;

fn test(_: Job.files) {
    expect("files 1 20", 0x8540c784);
    expect("files 9 20", 0x49280aa7);
    expect("files 2026 20", 0xf8275eee);
}

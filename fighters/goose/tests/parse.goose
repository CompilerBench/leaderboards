import .expect;

fn test(_: Job.parse) {
    expect("parse 1 50 2", 0x918887bd);
    expect("parse 9 50 2", 0x2f8d9551);
    expect("parse 2026 50 2", 0x8cbe556f);
}

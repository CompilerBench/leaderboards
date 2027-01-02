import .expect;

fn test(_: Job.regex) {
    expect("regex 1 50", 0x87205c18);
    expect("regex 9 50", 0x6b5d1a4e);
    expect("regex 2026 50", 0x09eb6b7f);
}

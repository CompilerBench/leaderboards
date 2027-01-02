import .expect;

fn test(_: Job.csv) {
    expect("csv 1 20", 0x1ab336bb);
    expect("csv 9 20", 0x0bbafe57);
    expect("csv 2026 20", 0x17b9509d);
}

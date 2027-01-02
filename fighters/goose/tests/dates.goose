import .expect;

fn test(_: Job.dates) {
    expect("dates 1 20", 0xcf77366d);
    expect("dates 9 20", 0x10e41e19);
    expect("dates 2026 20", 0x02a64521);
}

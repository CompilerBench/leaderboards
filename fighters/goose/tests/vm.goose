import .expect;

fn test(_: Job.vm) {
    expect("vm 1 50", 0xdda98940);
    expect("vm 9 50", 0x7d1037e7);
    expect("vm 2026 50", 0x65ab6881);
}

import .expect;

fn test(_: Job.life) {
    expect("life 1 16 4", 0x63ecb126);
    expect("life 9 16 4", 0x0d6b5feb);
    expect("life 2026 16 4", 0xcf00c721);
}

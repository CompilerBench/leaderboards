mod tests

fn bigint() {
    expect('bigint 1 5 2', 0xb8b10f3d)
    expect('bigint 9 5 2', 0x0821646c)
    expect('bigint 2026 5 2', 0x9079bbb2)
}

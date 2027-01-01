use jobs.lru

test "lru" {
    assert lru.run(1, 10, 200) == 0xf352ff62
    assert lru.run(9, 10, 200) == 0x8b90ff8e
    assert lru.run(2026, 10, 200) == 0x72c6d165
}

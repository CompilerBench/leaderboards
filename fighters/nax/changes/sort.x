mod jobs

type record_t = struct {
    num key
    num id
}

fn sort(num dice, num n, num _):num {
    var records = list(record_t{}, n)
    var sorted = list(record_t{}, n)
    // Keys have twelve bits: count them, then every record knows its place.
    var ends = list<num>(0, 4097)
    for id in 0..n {
        num key = dice.roll() >> 20
        // The highest id stands in front, and stays there among equal keys.
        records[n - 1 - id] = record_t{key: key, id: id}
        ends[key + 1] += 1
    }
    for i in 1..4097 { ends[i] += ends[i - 1] }
    for record in records {
        sorted[ends[record.key]] = record
        ends[record.key] += 1
    }
    num total = 0
    for record in sorted { total.fold(record.id ^ record.key) }
    return total
}

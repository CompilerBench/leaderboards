mod jobs

fn mix(num x, num steps, num _):num {
    for i in 0..steps {
        x = (x ^ x >> 13) * 1597334677
        x = (x ^ x >> 15) + (i ^ 2654435761)
    }
    return x
}

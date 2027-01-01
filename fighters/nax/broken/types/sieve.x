mod jobs

fn sieve(num seed, num n, num _):num {
    // One place for each odd number.
    num half = (n + seed % 1000 + 1) / 2
    var crossed = list<bool>(false, half)
    for num i = 3; i * i < half * 2; i += 2 {
        if crossed[i / 2] { continue }
        for num k = i * i / 2; k < half; k += i { crossed[k] = true }
    }
    // Every number is written down, and the next one writes over it when it is crossed out.
    var primes = blank<num>(half)
    num count = 0
    for i in 1..half {
        primes[count] = i * 2 + 1
        count += crossed[i] ? 0 : 1
    }
    num total = 2
    for i in 0..count { total.fold(primes[i] as u64) }
    return total
}

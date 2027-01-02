mod jobs

type place_t = struct {
    num key
    num value
    num time
    num older
    num newer
}

fn lru(num x, num size, num steps):num {
    // A ring of places from the oldest to the newest, and place 0 where it starts and ends. at[key] is the place of key, or 0.
    num count = size + 1
    var places = list(place_t{}, count)
    for i in 0..count {
        places[i] = place_t{key: size * 2, older: (i + size) % count, newer: (i + 1) % count}
    }
    var at = list<num>(0, size * 2 + 1)
    num total = 0
    for step in 0..steps {
        x.roll()
        num key = (x >> 8) % (size * 2)
        num i = at[key]
        var place = &places[i]
        num value = place.value
        if i == 0 || step - place.time >= size {
            value = 1
            i = i == 0 ? places[0].newer : i
            place = &places[i]
            at[place.key] = 0
            at[key] = i
            place.key = key
            place.value = x
            place.time = step
        }
        // Out of the ring, and in again as the newest.
        places[place.older].newer = place.newer
        places[place.newer].older = place.older
        place.older = places[0].older
        place.newer = 0
        places[place.older].newer = i
        places[0].older = i
        total.fold(value)
    }
    return total
}

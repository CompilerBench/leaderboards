mod jobs

type shape_t = struct {
    num state
    num kind
}

// Nobody can foresee the kind. These become selects and no jumps.
fn shape_t.hit(*self, num x):num {
    num kind = self.kind
    num old = self.state
    num state = old + 1
    num hit = state * x
    if kind == 0 {
        state = old + x
        hit = state >> 3
    }
    if kind == 1 {
        state = (old ^ x) * 31
        hit = state >> 5
    }
    if kind == 2 {
        state = (old << 5 | old >> 27) + x
        hit = state
    }
    if kind == 4 {
        state = old + x ^ old >> 7
        hit = state >> 1
    }
    self.state = state
    return hit
}

fn shapes(num x, num steps, num _):num {
    var all = list<shape_t>(shape_t{}, 1024)
    for i in 0..1024 {
        x.roll()
        all[i] = shape_t{state: x, kind: x % 5}
    }
    for step in 0..steps { x = all[x >> 12 & 1023].hit(x) ^ x.roll() }
    for i in 0..1024 { x = x * 33 + all[i].hit(1) }
    return x
}

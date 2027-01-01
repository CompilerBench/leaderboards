mod jobs

// What a class starts with. The bracket behind it is two further.
const CLASS = 91

// A place in the pattern that reads one byte: the bytes that fit, from first to last, and a bit for every place that
// can stand in front of it.
type spot_t = struct {
    u8 first
    u8 last
    u64 before
}

// A pattern as a machine: it is in a state, reads a byte and is in the next one.
type regex_t = struct {
    [spot_t] spots
    // The places that end a match.
    u64 ends
    // The places where the text read so far can be.
    [u64;64] states
    [[u8;128];64] next
}

// Reads up to the closing bracket: rows of places with a bar between them. A place is a byte or a class such as [a-z],
// maybe with a plus. Takes the places in front of the group and gives the ones that can end it.
fn regex_t.group(*self, ptr<reader_t> pattern, u64 before):u64 {
    u64 ends = 0
    u64 now = before
    for true {
        u8 first = pattern.take()
        match first {
            CLOSE -> { return ends | now }
            OPEN -> { now = self.group(pattern, now) }
            BAR -> {
                ends |= now
                now = before
            }
            PLUS -> { self.spots[self.spots.len() - 1].before |= now }
            _ -> {
                u8 last = first
                if first == CLASS {
                    string range = pattern.until(CLASS + 2)
                    first = range[0]
                    last = range[range.len() - 1]
                }
                u64 spot = 1 << self.spots.len() as u64
                self.spots.push(spot_t{first: first, last: last, before: now})
                now = spot
            }
        }
    }
    return 0
}

// The machine for a pattern that stands in brackets.
fn compile(string pattern):regex_t {
    // Place 0 is the start, which reads nothing.
    var regex = regex_t{spots: list<spot_t>(spot_t{}, 1), states: [1]}
    var reader = reader_t{text: pattern, at: 1}
    regex.ends = regex.group(&reader, 1)
    int count = 1
    for int state = 0; state < count; state += 1 {
        // Behind a match everything starts over.
        u64 before = (regex.states[state] & regex.ends) > 0 ? 1 : regex.states[state]
        [u64;128] after = []
        for i, spot in regex.spots {
            if (spot.before & before) > 0 {
                for c in spot.first..(spot.last + 1) { after[c] |= 1 << i as u64 }
            }
        }
        for c in 0..128 {
            // A match can start anywhere.
            regex.states[count] = after[c] | 1
            int to = 0
            for regex.states[to] != regex.states[count] { to += 1 }
            regex.next[state][c] = to as u8
            if to == count { count += 1 }
        }
    }
    return regex
}

fn letter(num dice, num n):text_t {
    [string;3] ends = ['.com', '.org', '.net']
    var out = text(n * 24)
    for i in 0..n {
        num kind = dice.roll() >> 30
        out.word(dice.word())
        if kind % 2 == 0 { out.number(dice.roll() >> 20 & 255) }
        if kind < 3 {
            out.put('@')
            out.word(dice.word())
            out.put(kind == 2 ? '.xyz' : ends[dice.roll() % 3])
        }
        out.push(SPACE)
    }
    return out
}

fn regex(num seed, num n, num _):num {
    var out = letter(seed, n)
    var regex = compile('([a-z]+[0-9]+@[a-z]+[.](com|org|net))')
    num total = 0
    num state = 0
    for i, c in out {
        state = regex.next[state][c] as num
        if (regex.states[state] & regex.ends) > 0 { total.fold(i as num + 1) }
    }
    return total
}

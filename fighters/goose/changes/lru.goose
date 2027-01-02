import dictionary;
import .kit;

// The entries are a ring in order of use. Entry 0 is where it starts and ends.
struct Entry { key: u32, value: u32, newer: u32, older: u32, since: u32 }
root struct Cache { room: u32, entries: Entry[>..], places: dictionary<u32, u32> }

fn unlink(cache: Cache&, entry: Entry&) {
    cache.entries[entry.newer].older = entry.older;
    cache.entries[entry.older].newer = entry.newer;
}

fn use(cache: Cache&, at: u32) {
    let ring .= cache.entries[0];
    let entry .= cache.entries[at];
    entry.newer = 0;
    entry.older = ring.older;
    cache.entries[ring.older].newer = at;
    ring.older = at;
}

fn get(cache: Cache&, key: u32, now: u32) -> u32? {
    let at = cache.places.get(key);
    guard at else { return null; }
    let entry .= cache.entries[at];
    if now - entry.since >= cache.room { return null; }
    cache.unlink(entry);
    cache.use(at);
    return entry.value;
}

fn put(cache: Cache&, key: u32, value: u32, now: u32) {
    var at = cache.entries.len as u32;
    let old = cache.places.get(key);
    if old {
        at = old;
        cache.unlink(cache.entries[at]);
    } else if at > cache.room {
        at = cache.entries[0].newer;
        cache.unlink(cache.entries[at]);
        cache.places.remove(cache.entries[at].key);
    } else {
        cache.entries.push(Entry { .. });
    }
    cache.entries[at] = Entry { key, value, 0, 0, now };
    cache.use(at);
    cache.places.insert(key, at);
}

fn run(_: Job.lru, dice: Dice&) -> u32 {
    var cache = Cache { dice.n, [Entry { .. }], .. };
    var total: u32 = 0;
    for now in dice.rounds {
        let x = dice.roll();
        let key = (x >> 8) % (dice.n * 2);
        let found = cache.get(key, now);
        total = total * 31 + (if found { found } else { 1 });
        if !found { cache.put(key, x, now); }
    }
    total
}

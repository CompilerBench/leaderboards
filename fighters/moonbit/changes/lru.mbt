///|
/// A map keeps the order things went in, so the first key is the one nobody used for longest.
priv struct Cache {
  room : Int32
  entries : Map[UInt32, Entry]
}

///|
#valtype
priv struct Entry {
  value : UInt32
  since : UInt32
}

///|
fn Cache::get(self : Cache, key : UInt32, now : UInt32) -> UInt32? {
  guard self.entries.remove_and_get(key) is Some(entry) &&
    now - entry.since < self.room.reinterpret_as_uint() else {
    None
  }
  self.entries[key] = entry
  Some(entry.value)
}

///|
fn Cache::put(self : Cache, key : UInt32, entry : Entry) -> Unit {
  if self.entries.length() == self.room &&
    self.entries.keys().next() is Some(oldest) {
    self.entries.remove(oldest)
  }
  self.entries[key] = entry
}

///|
pub fn lru(seed : UInt32, room : UInt32, steps : UInt32) -> UInt32 {
  let d = Dice::{ x: seed, }
  let cap = room.reinterpret_as_int()
  let cache = Cache::{ room: cap, entries: Map([], capacity=cap), }
  let mut total = 0U
  for now in 0U..<steps {
    let x = d.roll()
    let key = (x >> 8) % (room * 2)
    let value = match cache.get(key, now) {
      Some(value) => value
      None => {
        cache.put(key, { value: x, since: now, })
        1
      }
    }
    total = total * 31 + value
  }
  total
}

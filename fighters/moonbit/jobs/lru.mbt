///|
/// A map keeps the order things went in, so the first key is the one nobody used for longest.
priv struct Cache {
  room : Int32
  entries : Map[UInt32, UInt32]
}

///|
fn Cache::get(self : Cache, key : UInt32) -> UInt32? {
  let value = self.entries.remove_and_get(key)
  if value is Some(value) {
    self.entries[key] = value
  }
  value
}

///|
fn Cache::put(self : Cache, key : UInt32, value : UInt32) -> Unit {
  if self.entries.length() == self.room &&
    self.entries.keys().next() is Some(oldest) {
    self.entries.remove(oldest)
  }
  self.entries[key] = value
}

///|
pub fn lru(seed : UInt32, room : UInt32, steps : UInt32) -> UInt32 {
  let d = Dice::{ x: seed, }
  let cap = room.reinterpret_as_int()
  let cache = Cache::{ room: cap, entries: Map([], capacity=cap), }
  let mut total = 0U
  for _ in 0U..<steps {
    let x = d.roll()
    let key = (x >> 8) % (room * 2)
    let value = match cache.get(key) {
      Some(value) => value
      None => {
        cache.put(key, x)
        1
      }
    }
    total = total * 31 + value
  }
  total
}

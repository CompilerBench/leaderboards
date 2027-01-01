///|
/// Finds a job by name. Jobs with one size ignore the second.
pub let all : Map[String, (UInt32, UInt32, UInt32) -> UInt32 raise] = {
  "base64": (seed, n, _) => base64(seed, n),
  "bigint": (seed, n, rounds) => bigint(seed, n, rounds),
  "csv": (seed, n, _) => csv(seed, n),
  "dates": (seed, n, _) => dates(seed, n),
  "digest": (seed, n, rounds) => digest(seed, n, rounds),
  "files": (seed, n, _) => files(seed, n),
  "json": (seed, n, _) => json(seed, n),
  "life": (seed, size, rounds) => life(seed, size, rounds),
  "lru": (seed, room, steps) => lru(seed, room, steps),
  "markdown": (seed, blocks, _) => markdown(seed, blocks),
  "matrix": (seed, n, _) => matrix(seed, n),
  "mix": (seed, steps, _) => mix(seed, steps),
  "nbody": (seed, steps, _) => nbody(seed, steps),
  "parse": (seed, terms, rounds) => parse(seed, terms, rounds),
  "regex": (seed, n, _) => regex(seed, n),
  "route": (seed, n, _) => route(seed, n),
  "shapes": (seed, steps, _) => shapes(seed, steps),
  "sieve": (seed, n, _) => sieve(seed, n),
  "snapshots": (seed, n, _) => snapshots(seed, n),
  "sort": (seed, n, _) => sort(seed, n),
  "squeeze": (seed, n, _) => squeeze(seed, n),
  "trees": (seed, depth, rounds) => trees(seed, depth, rounds),
  "vm": (seed, loops, _) => vm(seed, loops),
  "words": (seed, n, _) => words(seed, n),
}

///|
priv struct Dice {
  mut x : UInt32
}

///|
fn next(x : UInt32) -> UInt32 {
  x * 1664525 + 1013904223
}

///|
fn Dice::roll(self : Dice) -> UInt32 {
  self.x = next(self.x)
  self.x
}

///|
fn Dice::write_word(self : Dice, text : StringBuilder) -> Unit {
  for _ in 0U..<(3U + (self.roll() >> 30)) {
    text.write_char((97U + ((self.roll() >> 24) & 15)).to_byte().to_char())
  }
}

///|
fn Dice::word(self : Dice) -> String {
  let text = StringBuilder(capacity=6)
  self.write_word(text)
  text.to_string()
}

///|
fn Dice::bytes(self : Dice, n : UInt32) -> Bytes {
  Bytes::makei(n.reinterpret_as_int(), _ => (self.roll() >> 24).to_byte())
}

///|
fn fnv(data : BytesView) -> UInt32 {
  let mut h = 2166136261U
  for byte in data {
    h = (h ^ byte.to_uint()) * 16777619
  }
  h
}

///|
/// All our texts are ASCII, so one character is one byte.
fn fnv_text(text : StringView) -> UInt32 {
  let mut h = 2166136261U
  for i in 0..<text.length() {
    h = (h ^ text.code_unit_at(i).to_uint()) * 16777619
  }
  h
}

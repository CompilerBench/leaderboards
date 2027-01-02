///|
pub fn words(seed : UInt32, n : UInt32) -> UInt32 {
  let d = Dice::{ x: seed, }
  let counts : Map[String, UInt32] = Map([], capacity=n.reinterpret_as_int())
  for _ in 0U..<n {
    counts.update_or_default(d.word(), 1, count => count + 1)
  }
  let mut total = 0U
  for word, count in counts {
    total += fnv_text(word) * count * count
  }
  total ^ counts.length().reinterpret_as_uint()
}

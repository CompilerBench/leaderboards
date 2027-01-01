///|
pub fn words(seed : UInt32, n : UInt32) -> UInt32 {
  let d = Dice::{ x: seed, }
  let counts : Map[String, UInt32] = Map([], capacity=n.reinterpret_as_int())
  for _ in 0U..<n {
    counts.update_or_default(d.word(), 1, count => count + 1)
  }
  let ranked = counts.to_array()
  ranked.sort_by((a, b) => {
    match b.1.compare(a.1) {
      0 => a.0.compare(b.0)
      c => c
    }
  })
  let mut total = 0U
  for entry in ranked.iter().take(10) {
    let (word, count) = entry
    total = total * 31 + fnv_text(word) + count
  }
  total
}

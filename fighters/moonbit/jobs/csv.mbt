///|
let cities : ReadOnlyArray[String] = ["cairo", "lima", "oslo", "tokyo"]

///|
fn table(d : Dice, n : UInt32) -> String {
  let rows = Array(capacity=n.reinterpret_as_int() + 1)
  rows.push(["city", "note", "amount"])
  for _ in 0U..<n {
    let city = cities[(d.roll() >> 30).reinterpret_as_int()]
    let quoted = d.roll() >> 31 == 1
    let mut note = d.word()
    if quoted {
      note = "\{note}, \"\{d.word()}\""
    }
    rows.push([city, note, "\{d.roll() >> 20}"])
  }
  @csv.CSV::from_array(rows).to_string()
}

///|
pub fn csv(seed : UInt32, n : UInt32) -> UInt32 raise {
  let sums : Map[String, UInt32] = Map([], capacity=4)
  for row in @csv.CSV::parse_string(table({ x: seed, }, n)).data() {
    guard row is [city, note, amount] else { fail("not three cells") }
    let sum = sums.get_or_default(city, 0)
    sums[city] = sum +
      @string.parse_uint(amount) +
      note.length().reinterpret_as_uint()
  }
  cities.fold(init=0, (total, city) => total * 31 + sums.get_or_default(city, 0))
}

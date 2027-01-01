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
    let amount = d.roll() >> 20
    let missing = d.roll() >> 29 == 0
    rows.push([city, note, if missing { "n/a" } else { "\{amount}" }])
  }
  @csv.CSV::from_array(rows).to_string()
}

///|
pub fn csv(seed : UInt32, n : UInt32) -> UInt32 raise {
  let sums : Map[String, UInt32] = Map([], capacity=4)
  let missing = []
  for i, row in @csv.CSV::parse_string(table({ x: seed, }, n)).data() {
    guard row is [city, note, amount] else { fail("not three cells") }
    if amount == "n/a" {
      missing.push(i.reinterpret_as_uint() + 1)
      continue
    }
    let sum = sums.get_or_default(city, 0)
    sums[city] = sum +
      @string.parse_uint(amount) +
      note.length().reinterpret_as_uint()
  }
  let total = cities.fold(init=0U, (total, city) => {
    total * 31 + sums.get_or_default(city, 0)
  })
  missing.fold(init=total, (total, number) => total * 31 + number)
}

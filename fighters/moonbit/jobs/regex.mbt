///|
let endings : ReadOnlyArray[String] = ["com", "org", "net"]

///|
fn letter(d : Dice, n : UInt32) -> String {
  let count = n.reinterpret_as_int()
  let out = StringBuilder(capacity=count * 16)
  for i in 0..<count {
    if i > 0 {
      out.write_char(' ')
    }
    let kind = d.roll() >> 30
    d.write_word(out)
    if kind is (0 | 2) {
      out.write_object((d.roll() >> 20) & 255)
    }
    if kind < 3 {
      out.write_char('@')
      d.write_word(out)
      out.write_char('.')
      if kind == 2 {
        out.write_string("xyz")
      } else {
        out.write_string(endings[(d.roll() % 3).reinterpret_as_int()])
      }
    }
  }
  out.to_string()
}

///|
pub fn regex(seed : UInt32, n : UInt32) -> UInt32 {
  let address = re"[a-z]+[0-9]+@[a-z]+\.(com|org|net)"
  let text = letter({ x: seed, }, n)
  let mut total = 0U
  for found in address.find(text) {
    let end = text.length() - found.after().length()
    total = total * 31 + end.reinterpret_as_uint()
  }
  total
}

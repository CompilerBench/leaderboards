///|
pub fn files(seed : UInt32, n : UInt32) -> UInt32 raise {
  let path = "chore.txt"
  let d = Dice::{ x: seed, }
  let text = StringBuilder(capacity=n.reinterpret_as_int() * 7)
  for _ in 0U..<n {
    d.write_word(text)
    text.write_char('\n')
  }
  @fs.write_string_to_file(path, text.to_string())
  let mut total = 0U
  for line in @fs.read_file_to_string(path).trim_end().split("\n") {
    total = total * 31 + fnv_text(line)
  }
  @fs.remove_file(path)
  total
}

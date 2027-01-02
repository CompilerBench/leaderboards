///|
fn answer(line : String) -> UInt32 raise {
  guard line.split(" ").to_array() is [job, seed, size, .. rest] else {
    fail("not a question: \{line}")
  }
  guard @jobs.all.get(job.to_owned()) is Some(run) else {
    fail("no such job: \{job}")
  }
  let second = if rest is [size] { @string.parse_uint(size) } else { 0 }
  run(@string.parse_uint(seed), @string.parse_uint(size), second)
}

///|
async fn main {
  while @stdio.stdin.read_until(b"\n") is Some(line) {
    let text = answer(@utf8.decode(line)).to_string(radix=16).pad_start(8, '0')
    @stdio.stdout.write(@utf8.encode("\{text}\n"))
  }
}

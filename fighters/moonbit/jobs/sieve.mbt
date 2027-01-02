///|
pub fn sieve(seed : UInt32, n : UInt32) -> UInt32 {
  let top = (n + seed % 1000).reinterpret_as_int()
  if top < 2 {
    return 0U
  }
  let count = (top - 1) / 2
  let crossed = FixedArray::make(count, false)
  let mut total = 2U
  for idx in 0..<count {
    if crossed[idx] {
      continue
    }
    let p = idx * 2 + 3
    total = total * 31 + p.reinterpret_as_uint()
    if p > top / p {
      continue // p * p is past the end, and may not fit in an Int
    }
    for k = (p * p - 3) / 2; k < count; k = k + p {
      crossed[k] = true
    }
  }
  total
}

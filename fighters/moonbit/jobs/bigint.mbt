///|
fn product_range(nums : FixedArray[UInt32], lo : Int32, hi : Int32) -> BigInt {
  let count = hi - lo
  if count <= 0 {
    return 1N
  }
  if count == 1 {
    return @bigint.BigInt::from_uint(nums[lo])
  }
  if count == 2 {
    return @bigint.BigInt::from_uint64(
      nums[lo].to_uint64() * nums[lo + 1].to_uint64(),
    )
  }
  let mid = lo + count / 2
  product_range(nums, lo, mid) * product_range(nums, mid, hi)
}

///|
fn product(d : Dice, n : UInt32) -> BigInt {
  let count = n.reinterpret_as_int()
  let nums = FixedArray::makei(count, _ => d.roll() | 1)
  product_range(nums, 0, count)
}

///|
pub fn bigint(seed : UInt32, n : UInt32, rounds : UInt32) -> UInt32 {
  let d = Dice::{ x: seed, }
  let mut total = 0U
  for _ in 0U..<rounds {
    let a = product(d, n)
    let b = product(d, n)
    total = total * 31 + fnv_text((a * (b + 1N)).to_string())
  }
  total
}

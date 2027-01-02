///|
fn step(cur : FixedArray[Byte], nxt : FixedArray[Byte], size : Int32) -> Unit {
  for y in 0..<size {
    let above = (y + size - 1) % size * size
    let row = y * size
    let below = (y + 1) % size * size
    for x in 0..<size {
      let left = (x + size - 1) % size
      let right = (x + 1) % size
      let near = cur[above + left] +
        cur[above + x] +
        cur[above + right] +
        cur[row + left] +
        cur[row + right] +
        cur[below + left] +
        cur[below + x] +
        cur[below + right]
      nxt[row + x] = if near == 3 || (near == 2 && cur[row + x] == 1) {
        b'\x01'
      } else {
        b'\x00'
      }
    }
  }
}

///|
pub fn life(seed : UInt32, size : UInt32, rounds : UInt32) -> UInt32 {
  let d = Dice::{ x: seed, }
  let size = size.reinterpret_as_int()
  let mut cur = FixedArray::makei(size * size, _ => {
    if d.roll() >> 30 == 0 {
      b'\x01'
    } else {
      b'\x00'
    }
  })
  let mut nxt = FixedArray::make(size * size, b'\x00')
  for _ in 0U..<rounds {
    step(cur, nxt, size)
    let tmp = cur
    cur = nxt
    nxt = tmp
  }
  let mut total = 0U
  for cell in cur {
    total = total * 31 + cell.to_uint()
  }
  total
}

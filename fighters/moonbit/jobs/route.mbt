///|
#valtype
priv struct Road {
  to : Int32
  cost : UInt32
}

///|
#derive(Eq)
#valtype
priv struct Step {
  far : UInt32
  at : Int32
}

///|
impl Compare for Step with fn compare(self, other) {
  match other.far.compare(self.far) {
    0 => other.at.compare(self.at)
    c => c
  }
}

///|
pub fn route(seed : UInt32, n : UInt32) -> UInt32 {
  let d = Dice::{ x: seed, }
  let size = n.reinterpret_as_int()
  let roads = FixedArray::makei(size * 5, idx => {
    let i = idx / 5
    if idx % 5 == 4 {
      Road::{ to: (i + 1) % size, cost: 200, }
    } else {
      let to = (d.roll() % n).reinterpret_as_int()
      { to, cost: 1 + (d.roll() >> 24), }
    }
  })
  let best = FixedArray::make(size, @uint.MAX_VALUE)
  best[0] = 0
  let queue = @priority_queue.from_array([Step::{ far: 0U, at: 0, }])
  while queue.pop() is Some(step) {
    if step.far > best[step.at] {
      continue
    }
    let base = step.at * 5
    for k in 0..<5 {
      let road = roads[base + k]
      let sum = step.far + road.cost
      if sum < best[road.to] {
        best[road.to] = sum
        queue.push(Step::{ far: sum, at: road.to, })
      }
    }
  }
  best.fold(init=0, (total, far) => total * 31 + far)
}

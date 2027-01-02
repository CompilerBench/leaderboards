///|
#valtype
priv struct Record {
  key : UInt32
  id : UInt32
}

///|
pub fn sort(seed : UInt32, n : UInt32) -> UInt32 {
  let d = Dice::{ x: seed, }
  let records = Array::makei(n.reinterpret_as_int(), i => Record::{
    key: d.roll() >> 20,
    id: i.reinterpret_as_uint(),
  })
  records.sort_by((a, b) => {
    match a.key.compare(b.key) {
      0 => a.id.compare(b.id)
      c => c
    }
  })
  records.fold(init=0, (total, r) => total * 31 + (r.id ^ r.key))
}

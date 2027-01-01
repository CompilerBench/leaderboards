///|
let program =
  #|get 0 push 1664525 mul push 1013904223 add set 0
  #|get 0 push 13 shr push 255 and set 2
  #|get 2 load get 0 xor push 5 rot get 2 store
  #|get 1 get 2 load add set 1
  #|get 3 push 4294967295 add set 3
  #|get 3 jump 0 halt

///|
priv enum Instruction {
  Push(UInt32)
  Get(Int32)
  Set(Int32)
  Load
  Store
  Add
  Mul
  Xor
  And
  Shr
  Rot
  Jump(Int32)
  Halt
}

///|
fn assemble(text : String) -> FixedArray[Instruction] raise {
  let code = []
  for tokens = re"[[:space:]]+".split(text).to_array()[:] {
    let (instruction, rest) = match tokens {
      [] => break
      ["push", n, .. rest] => (Push(@string.parse_uint(n)), rest)
      ["get", n, .. rest] => (Get(@string.parse_int(n)), rest)
      ["set", n, .. rest] => (Set(@string.parse_int(n)), rest)
      ["jump", n, .. rest] => (Jump(@string.parse_int(n)), rest)
      ["load", .. rest] => (Load, rest)
      ["store", .. rest] => (Store, rest)
      ["add", .. rest] => (Add, rest)
      ["mul", .. rest] => (Mul, rest)
      ["xor", .. rest] => (Xor, rest)
      ["and", .. rest] => (And, rest)
      ["shr", .. rest] => (Shr, rest)
      ["rot", .. rest] => (Rot, rest)
      ["halt", .. rest] => (Halt, rest)
      [token, ..] => fail("no such instruction: \{token}")
    }
    code.push(instruction)
    continue rest
  }
  FixedArray::from_array(code)
}

///|
fn execute(
  code : FixedArray[Instruction],
  slots : FixedArray[UInt32],
) -> UInt32 {
  let memory = FixedArray::make(256, 0U)
  let stack = FixedArray::make(64, 0U)
  let mut top = 0
  for at = 0 {
    match code[at] {
      Push(value) => {
        stack[top] = value
        top += 1
      }
      Get(slot) => {
        stack[top] = slots[slot]
        top += 1
      }
      Set(slot) => {
        top -= 1
        slots[slot] = stack[top]
      }
      Load => stack[top - 1] = memory[stack[top - 1].reinterpret_as_int()]
      Store => {
        top -= 2
        memory[stack[top + 1].reinterpret_as_int()] = stack[top]
      }
      Add => {
        top -= 1
        stack[top - 1] = stack[top] + stack[top - 1]
      }
      Mul => {
        top -= 1
        stack[top - 1] = stack[top] * stack[top - 1]
      }
      Xor => {
        top -= 1
        stack[top - 1] = stack[top] ^ stack[top - 1]
      }
      And => {
        top -= 1
        stack[top - 1] = stack[top] & stack[top - 1]
      }
      Shr => {
        top -= 1
        stack[top - 1] = stack[top - 1] >> stack[top].reinterpret_as_int()
      }
      Rot => {
        top -= 1
        let by = stack[top].reinterpret_as_int()
        let value = stack[top - 1]
        stack[top - 1] = (value << by) | (value >> (32 - by))
      }
      Jump(to) => {
        top -= 1
        if stack[top] != 0 {
          continue to
        }
      }
      Halt => break slots[1]
    }
    continue at + 1
  }
}

///|
pub fn vm(seed : UInt32, loops : UInt32) -> UInt32 raise {
  execute(assemble(program), [seed, 0, 0, loops])
}

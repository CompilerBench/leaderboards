///|
fn sheet(d : Dice, terms : UInt32) -> String {
  let signs : ReadOnlyArray[Char] = ['+', '-', '*', '/']
  let text = StringBuilder(capacity=terms.reinterpret_as_int() * 6)
  let mut open = 0
  for i in 0U..<terms {
    if i > 0 {
      text <+ " \{signs[((d.roll() >> 28) & 3).reinterpret_as_int()]} "
    }
    if d.roll() >> 30 == 0 && open < 8 {
      text.write_char('(')
      open += 1
    }
    let value = d.roll()
    if value >> 28 == 0 {
      text.write_char('x')
    } else {
      text.write_object((value >> 8) & 65535)
    }
    if d.roll() >> 30 == 0 && open > 0 {
      text.write_char(')')
      open -= 1
    }
  }
  for _ in 0..<open {
    text.write_char(')')
  }
  text.to_string()
}

///|
priv suberror DivisionByZero

///|
priv struct Parser {
  text : String
  len : Int32
  mut pos : Int32
  x : UInt32
}

///|
fn Parser::skip_blanks(self : Parser) -> Unit {
  while self.pos < self.len && self.text.code_unit_at(self.pos) == ' ' {
    self.pos += 1
  }
}

///|
fn Parser::factor(self : Parser) -> UInt32 raise DivisionByZero {
  self.skip_blanks()
  if self.pos >= self.len {
    return 0U
  }
  let c = self.text.code_unit_at(self.pos)
  if c == 'x' {
    self.pos += 1
    self.x
  } else if c == '(' {
    self.pos += 1
    let value = self.expression()
    if self.pos < self.len && self.text.code_unit_at(self.pos) == ')' {
      self.pos += 1
    }
    value
  } else {
    let mut value = 0U
    while self.pos < self.len {
      let ch = self.text.code_unit_at(self.pos)
      if ch is ('0'..<='9') {
        value = value * 10 + (ch.to_uint() - 48)
        self.pos += 1
      } else {
        break
      }
    }
    value
  }
}

///|
fn Parser::term(self : Parser) -> UInt32 raise DivisionByZero {
  let mut value = self.factor()
  self.skip_blanks()
  while self.pos < self.len {
    let sign = self.text.code_unit_at(self.pos)
    if sign == '*' || sign == '/' {
      self.pos += 1
      let by = self.factor()
      guard sign == '*' || by != 0 else { raise DivisionByZero }
      value = if sign == '*' { value * by } else { value / by }
      self.skip_blanks()
    } else {
      break
    }
  }
  value
}

///|
fn Parser::expression(self : Parser) -> UInt32 raise DivisionByZero {
  let mut value = self.term()
  while self.pos < self.len {
    let sign = self.text.code_unit_at(self.pos)
    if sign == '+' || sign == '-' {
      self.pos += 1
      let by = self.term()
      value = if sign == '+' { value + by } else { value - by }
    } else {
      break
    }
  }
  value
}

///|
pub fn parse(seed : UInt32, terms : UInt32, rounds : UInt32) -> UInt32 {
  let text = sheet({ x: seed, }, terms)
  let len = text.length()
  let mut total = 0U
  for r in 0U..<rounds {
    let value = Parser::{ text, len, pos: 0, x: seed + r, }.expression() catch {
      DivisionByZero => 57005
    }
    total = total * 33 + value
  }
  total
}

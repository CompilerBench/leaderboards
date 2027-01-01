mod jobs

fn text_t.person(*self, num id, ptr<num> dice) {
    self.put('{"id": ')
    self.number(id)
    self.put(', "name": "')
    self.word(dice.word())
    self.put('", "score": ')
    self.number(dice.roll() >> 12)
    self.put(', "good": ')
    self.put(dice.roll() >> 31 == 1 ? 'true' : 'false')
    self.put(', "tags": [')
    for i in 0..(dice.roll() >> 30) {
        if i > 0 { self.put(', ') }
        self.push(QUOTE)
        self.word(dice.word())
        self.push(QUOTE)
    }
    self.put(']}')
}

fn json(num dice, num n, num _):num {
    var out = text(n * 110 + 2)
    out.put('[')
    for id in 0..n {
        if id > 0 { out.put(', ') }
        out.person(id, &dice)
    }
    out.put(']')
    var reader = reader_t{text: out.view(), at: 1}
    num total = 0
    // A brace for each of them, and the bracket at the end.
    for reader.next() == 123 {
        num sum = 0
        num score = 0
        bool good = false
        for reader.next() == QUOTE {
            match reader.until(QUOTE) {
                'id' -> { sum += reader.number() }
                'name' -> {
                    reader.next()
                    sum += reader.until(QUOTE).len() as num
                }
                'score' -> { score = reader.number() }
                'good' -> {
                    // The t of true. What is left of the word has 3 letters, or 4 after an f.
                    good = reader.next() == 116
                    reader.at += good ? 3 : 4
                }
                'tags' -> {
                    reader.next()
                    for reader.next() == QUOTE {
                        reader.until(QUOTE)
                        sum += 1
                    }
                }
                _ -> {}
            }
        }
        total.fold(sum)
        if good { total += score }
    }
    return total
}

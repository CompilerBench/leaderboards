mod jobs

import libc

// Text stands in quotes, and a quote in it is two of them. Behind it comes a comma.
fn text_t.cell(*self, string cell) {
    self.push(QUOTE)
    for c in cell {
        if c == QUOTE { self.push(c) }
        self.push(c)
    }
    self.put('",')
}

fn reader_t.cell(*self):string {
    var cell = text(32)
    // Every piece ends with a quote, and the last one doesn't belong to the cell.
    for self.take() == QUOTE {
        cell.put(self.until(QUOTE))
        cell.push(QUOTE)
    }
    cell.more(-1)
    return cell.view()
}

fn csv(num dice, num n, num _):num {
    [string;4] cities = ['cairo', 'lima', 'oslo', 'tokyo']
    var out = text(n * 40)
    for i in 0..n {
        out.cell(cities[dice.roll() >> 30])
        num quoted = dice.roll() >> 31
        var note = text(32)
        note.word(dice.word())
        if quoted > 0 {
            note.put(', "')
            note.word(dice.word())
            note.push(QUOTE)
        }
        out.cell(note.view())
        num amount = dice.roll() >> 20
        if dice.roll() >> 29 == 0 { out.put('n/a') } else { out.number(amount) }
        out.push(NEWLINE)
    }
    var reader = reader_t{text: out.view()}
    // One for each city.
    var sums = list<num>(0, 4)
    for row in 0..n {
        string city = reader.cell()
        string note = reader.cell()
        string amount = reader.until(NEWLINE)
        int i = 0
        for cities[i] != city { i += 1 }
        if amount == 'n/a' { sums.push(row + 1) } else { sums[i] += note.len() as num + libc.atol(amount.to_cstr()) as num }
    }
    num total = 0
    for sum in sums { total.fold(sum) }
    return total
}

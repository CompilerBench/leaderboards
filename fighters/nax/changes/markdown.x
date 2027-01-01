mod jobs

const HASH = 35
const AND = 38
const LESS = 60
const MORE = 62
const TICK = 96

fn text_t.marked(*self, string mark, u64 word) {
    self.put(mark)
    self.word(word)
    self.put(mark)
}

// A few words, each with a blank behind it.
fn text_t.words(*self, ptr<num> dice) {
    for i in 0..(3 + (dice.roll() >> 29)) {
        match dice.roll() >> 28 {
            0 -> self.marked('**', dice.word())
            1 -> self.marked('`', dice.word())
            2 -> self.push(LESS)
            3 -> self.push(AND)
            _ -> self.word(dice.word())
        }
        self.push(SPACE)
    }
}

fn document(num dice, num blocks):text_t {
    var out = text(blocks * 128)
    for i in 0..blocks {
        num kind = dice.roll() >> 29
        if kind == 0 {
            for level in 0..(1 + (dice.roll() >> 30) % 3) { out.push(HASH) }
            out.push(SPACE)
        } else if kind < 4 {
            out.put('- ')
        }
        if kind == 5 {
            for cell in 0..(2 + (dice.roll() >> 31)) {
                out.put('| ')
                out.words(&dice)
            }
            out.push(BAR)
        } else if kind != 4 { out.words(&dice) }
        out.push(NEWLINE)
    }
    return out
}

fn text_t.tag(*self, string start, string name) {
    self.put(start)
    self.put(name)
    self.push(MORE)
}

// A piece of the page with its tag around it, and without the blanks at its ends.
fn text_t.element(*self, string name, string piece) {
    self.tag('<', name)
    bool bold = false
    bool code = false
    int end = piece.len()
    for piece[end - 1] == SPACE { end -= 1 }
    int i = 0
    for piece[i] == SPACE { i += 1 }
    for i < end {
        u8 c = piece[i]
        i += 1
        if c == STAR && piece[i] == STAR {
            bold = !bold
            self.put(bold ? '<b>' : '</b>')
            i += 1
        } else if c == TICK {
            code = !code
            self.put(code ? '<code>' : '</code>')
        } else if c == LESS {
            self.put('&lt;')
        } else if c == AND {
            self.put('&amp;')
        } else {
            self.push(c)
        }
    }
    self.tag('</', name)
}

fn markdown(num dice, num blocks, num _):num {
    var page = document(dice, blocks)
    // One more empty line closes the list that is still open at the end.
    page.push(NEWLINE)
    var reader = reader_t{text: page.view()}
    var out = text(page.len() as num * 4)
    string inside = ''
    for reader.at < page.len() {
        u8 first = page[reader.at]
        string line = reader.until(NEWLINE)
        string around = first == DASH ? 'ul' : first == BAR ? 'table' : ''
        if around != inside {
            if inside != '' {
                out.tag('</', inside)
                out.push(NEWLINE)
            }
            if around != '' {
                out.tag('<', around)
                out.push(NEWLINE)
            }
            inside = around
        }
        if first == NEWLINE { continue }
        match first {
            DASH -> { out.element('li', line[1..]) }
            HASH -> {
                [string;4] names = ['', 'h1', 'h2', 'h3']
                int level = 1
                for line[level] == HASH { level += 1 }
                out.element(names[level], line[level..])
            }
            BAR -> {
                var cells = reader_t{text: line, at: 1}
                out.put('<tr>')
                for cells.at < line.len() { out.element('td', cells.until(BAR)) }
                out.put('</tr>')
            }
            _ -> { out.element('p', line) }
        }
        out.push(NEWLINE)
    }
    return out.view().hash()
}

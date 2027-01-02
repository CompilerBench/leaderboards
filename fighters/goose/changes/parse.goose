import .kit;

fn sheet(dice: Dice&) -> u8[>..] {
    var text: u8[>..] = [];
    var depth = 0;
    for i in dice.n {
        if i > 0 { text.append([" + ", " - ", " * ", " / "][dice.roll() >> 28 & 3]); }
        if dice.roll() >> 30 == 0 && depth < 8 {
            text.push('(');
            depth++;
        }
        let value = dice.roll();
        if value >> 28 > 0 { format(text, value >> 8 & 65535); } else { text.push('x'); }
        if dice.roll() >> 30 == 0 && depth > 0 {
            text.push(')');
            depth--;
        }
    }
    text.push_n(')', depth);
    text
}

fn evaluate(text: u8[:], x: u32) -> u32 {
    var at = 0;
    // Skips blanks and returns the next character, or nothing at the end.
    fn peek() -> u8 {
        while at < text.len && text[at] == ' ' { at++; }
        if at < text.len { text[at] } else { 0 }
    }
    fn factor() -> u32 {
        let c = peek();
        if c == 'x' { at++; return x; }
        if c == '(' {
            at++;
            let value = expression();
            peek();
            at++;
            return value;
        }
        var value: u32 = 0;
        while at < text.len && ascii::is_digit(text[at]) {
            value = value * 10 + text[at] - '0';
            at++;
        }
        return value;
    }
    fn term() -> u32 {
        var value = factor();
        loop {
            let c = peek();
            if c != '*' && c != '/' { return value; }
            at++;
            let by = factor();
            if c == '*' { value *= by; } else if by > 0 { value /= by; } else { return 57005 from evaluate; }
        }
    }
    recursive fn expression() -> u32 {
        var value = term();
        loop {
            let c = peek();
            if c != '+' && c != '-' { return value; }
            at++;
            if c == '+' { value += term(); } else { value -= term(); }
        }
    }
    expression()
}

fn run(_: Job.parse, dice: Dice&) -> u32 {
    let seed = dice.x;
    let text = sheet(dice);
    var total: u32 = 0;
    for r in dice.rounds { total = total * 33 + evaluate(text, seed + r); }
    total
}

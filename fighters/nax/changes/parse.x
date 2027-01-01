mod jobs

// A sum such as (3 + x) * 7, with a 0 at the end.
fn sheet(num dice, num terms):text_t {
    var out = text(terms * 11 + 9)
    [string;4] signs = [' + ', ' - ', ' * ', ' / ']
    int depth = 0
    for i in 0..terms {
        if i > 0 { out.put(signs[dice.roll() >> 28 & 3]) }
        if dice.roll() >> 30 == 0 && depth < 8 {
            out.push(OPEN)
            depth += 1
        }
        num value = dice.roll()
        if value >> 28 > 0 { out.number(value >> 8 & 65535) } else { out.put('x') }
        if dice.roll() >> 30 == 0 && depth > 0 {
            out.push(CLOSE)
            depth -= 1
        }
    }
    for i in 0..depth { out.push(CLOSE) }
    out.push(0)
    return out
}

// How far a sum is: what is complete, the product behind it with its sign, and the operator that waits for a number.
type sum_t = struct {
    num sum
    num sign
    num product
    u8 op
}

fn value(string sheet, num x):num {
    int at = 0
    // The sums around the brackets that are open.
    [sum_t;9] outside = []
    int depth = 0
    var now = sum_t{op: PLUS}
    for true {
        u8 c = sheet[at]
        at += 1
        num number = x
        if c == SPACE { continue }
        if c == OPEN {
            outside[depth] = now
            depth += 1
            now = sum_t{op: PLUS}
            continue
        }
        if c == CLOSE || c == 0 {
            number = now.sum + now.sign * now.product
            if c == 0 { return number }
            depth -= 1
            now = outside[depth]
        } else if c < ZERO {
            now.op = c
            continue
        } else if c < COLON {
            number = c as num - ZERO
            for c = sheet[at]; c >= ZERO; c = sheet[at] {
                number = number * 10 + c as num - ZERO
                at += 1
            }
        }
        match now.op {
            STAR -> { now.product *= number }
            47 -> {     // a slash
                if number == 0 { return 57005 }
                now.product /= number
            }
            _ -> {
                now.sum += now.sign * now.product
                // Plus is 43 and minus is 45, which makes 1 and -1.
                now.sign = 44 - now.op as num
                now.product = number
            }
        }
    }
    return 0
}

fn parse(num seed, num terms, num rounds):num {
    string sheet = sheet(seed, terms).view()
    num total = 0
    for round in 0..rounds { total = total * 33 + value(sheet, seed + round) }
    return total
}

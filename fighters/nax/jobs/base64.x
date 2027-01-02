mod jobs

// The last one fills up the end.
const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='

// Three bytes are four digits of six bits each. There is a 0 behind the data.
fn encode(text_t data, num n):text_t {
    var out = text(n * 2 + 4)
    for i in 0..((n + 2) / 3 * 4) {
        // The two bytes that this digit is in.
        num two = data[i * 3 / 4] as num << 8 | data[i * 3 / 4 + 1] as num
        out.push(DIGITS[i * 3 > n * 4 ? 64 : two >> 10 - i * 6 % 8 & 63])
    }
    return out
}

fn decode(text_t code):text_t {
    var out = text(code.len() as num)
    num bits = 0
    for i, c in code {
        num digit = 0
        for DIGITS[digit] != c { digit += 1 }
        bits = bits << 6 | digit
        // Every digit but the first of four ends a byte.
        if i % 4 > 0 && digit < 64 { out.push((bits >> 6 - i as num % 4 * 2) as u8) }
    }
    return out
}

fn base64(num dice, num n, num _):num {
    var data = text(n)
    for i in 0..n { data.push((dice.roll() >> 24) as u8) }
    string before = data.view()
    data.write(3, 0)
    var code = encode(data, n)
    return decode(code).view() == before ? code.view().hash() : 0
}

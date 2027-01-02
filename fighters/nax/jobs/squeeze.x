mod jobs

// The code of a byte: the last `size` bits of `bits`.
type code_t = struct {
    u64 bits
    u64 size
}

// Takes the smallest number out. A 0 is none, and 0 - 1 is more than any other.
fn smallest([u64] numbers):u64 {
    u64 least = 0
    int at = 0
    for i, number in numbers {
        if number - 1 < least - 1 {
            least = number
            at = i
        }
    }
    numbers[at] = 0
    return least
}

// Huffman codes. The parts 0 to 255 are the bytes, and every two that are joined make a new one behind them. A weight is
// how often a part comes, and in the last nine bits its number.
fn plan(string data):[code_t] {
    var weights = list<u64>(0, 511)
    for byte in data { weights[byte] = (weights[byte] | byte as u64) + 512 }
    // The part that this one is half of, and in the last bit which half.
    var parents = list<int>(0, 511)
    for top in 256..511 {
        u64 left = smallest(weights)
        u64 right = smallest(weights)
        if right == 0 { break }
        parents[left & 511] = top * 2
        parents[right & 511] = top * 2 + 1
        weights[top] = (left >> 9) + (right >> 9) << 9 | top as u64
    }
    var codes = list<code_t>(code_t{}, 511)
    for int i = 510; i >= 0; i -= 1 {
        var parent = codes[parents[i] / 2]
        if parents[i] > 0 { codes[i] = code_t{bits: parent.bits * 2 | parents[i] as u64 & 1, size: parent.size + 1} }
    }
    return codes[..256]
}

// The codes of all bytes one after another.
fn pack(string data, [code_t] codes):text_t {
    var out = text(data.len() as num * 2)
    u64 hold = 0
    u64 held = 0
    for byte in data {
        var code = codes[byte]
        hold = hold << code.size | code.bits
        held += code.size
        if held >= 32 {
            held -= 32
            out.write(4, flip(hold >> held << 32))
        }
    }
    out.write((held + 7) as int / 8, flip(hold << (64 - held)))
    return out
}

// Unpacks, and tells how many bits that took, or 0 when it is not the data.
fn unpack(text_t packed, [code_t] codes, string data):num {
    u64 longest = 0
    for code in codes { longest = code.size > longest ? code.size : longest }
    // For all that the next bits can be, the byte whose code they start with, and above it how long that code is.
    var table = list<u64>(0, 1 << longest as num)
    for i, code in codes {
        u64 rest = longest - code.size
        if code.size > 0 {
            for next in (code.bits << rest)..(code.bits + 1 << rest) { table[next] = code.size << 8 | i as u64 }
        }
    }
    u64 hold = 0
    u64 held = 0
    num at = 0
    for byte in data {
        if held < longest {
            hold = hold << 32 | flip(*(&packed[at] as anyptr as ptr<u64>)) >> 32
            held += 32
            at += 4
        }
        u64 found = table[hold >> (held - longest) & (1 << longest) - 1]
        if found as u8 != byte { return 0 }
        held -= found >> 8
    }
    return at * 8 - held as num
}

fn squeeze(num dice, num n, num _):num {
    var out = text(n)
    for num i = 0; i < n; i += 4 {
        // Every byte is made of two rolls.
        u64 rolls = tops(dice)
        dice = leap(dice, 8)
        rolls &= rolls >> 8
        for k in 0..4 {
            out.push((rolls >> 4 & 15) as u8)
            rolls >>= 16
        }
    }
    var data = out.view()[..n as int]
    var codes = plan(data)
    var packed = pack(data, codes)
    num hash = packed.view().hash()
    // The last read can start behind the codes.
    packed.write(4, 0)
    return hash ^ unpack(packed, codes, data)
}

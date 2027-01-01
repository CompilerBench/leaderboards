mod jobs

// FNV-1a again, for six letters in one number. A 0 is no letter. How many there are can't be foreseen, so there is no
// jump for it.
fn spell(u64 word):num {
    num hash = 2166136261
    for i in 0..6 {
        num letter = (word >> 40) as num & 255
        num next = (hash ^ letter) * 16777619
        hash = letter > 0 ? next : hash
        word <<= 8
    }
    return hash
}

fn words(num dice, num n, num _):num {
    // A hash table that always has free places. Which one a word gets is up to the top half of the product. A place has
    // 65536 less how often the word came, and below that its letters in 48 bits: the smallest number is the most common
    // word, and of equal ones the first in the alphabet.
    int size = 1
    for size <= n as int { size *= 2 }
    var table = list<u64>(0, size as num)
    for i in 0..n {
        u64 word = flip(dice.word()) >> 16
        int at = (word * 0x9e3779b97f4a7c15 >> 32) as int & size - 1
        // No jump for a free place alone: nobody can foresee if a word is new.
        for (table[at] > 0 ? table[at] ^ word : 0) << 16 > 0 { at = at + 1 & size - 1 }
        table[at] = (table[at] | word) - (1 << 48)
    }
    num different = 0
    num total = 0
    for entry in table {
        // For a free place this is 65536, and its square is 0 in 32 bits.
        num count = 65536 - (entry >> 48) as num
        different += entry > 0 ? 1 : 0
        total += spell(entry) * count * count
    }
    return total ^ different
}

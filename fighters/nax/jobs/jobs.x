mod jobs

import allocator.arena
import allocator.types.{vec_header_t}
import arch.bits
import arch.simd
import libc

// All numbers here wrap around at 32 bits.
pub type num = u32

// Everything a question needs comes from here, and is given back at once when the next one arrives.
ptr<arena.arena_t> pool = null

// A list of count values that all start as the given one.
fn list<T>(T value, num count):[T] { return vec<T>.alloc(pool, value, count as int) }

// The same, but not cleared: for what is written before it is read.
fn blank<T>(num count):[T] {
    int size = count as int
    var header = vec_header_t{data: pool.alloc(size * @sizeof(T)), length: size, capacity: size, allocator: pool}
    return header as anyptr as [T]
}

// The dice: a number that is the last roll, at first the seed. This makes it the roll after that.
fn num.roll(*self):num {
    *self = *self * 1664525 + 1013904223
    return *self
}

fn num.fold(*self, num x) { *self = *self * 31 + x }

// A roll has to wait for the one before it, unless it leaps there: k rolls ahead of x, for k from 1 to 8, is
// x * leaps[k - 1] + leaps[k + 7].
[num;16] leaps = []

fn leap(num x, num rolls):num { return x * leaps[rolls - 1] + leaps[rolls + 7] }

// The top bytes of the next eight rolls, the first in the lowest one. Leaps to all of them side by side.
#inline always
asm tops(num x):u64 {
    u32x4 rolls = simd.SPLAT32 x
    ptr<num> at = LEA leaps
    u32x4 a = VLD [at]
    u32x4 b = VLD [at + 16]
    u32x4 c = VLD [at + 32]
    u32x4 d = VLD [at + 48]
    a = VMUL a, rolls
    b = VMUL b, rolls
    a = VADD a, c
    b = VADD b, d
    a = simd.UNZIPODD16 a, b
    a = simd.UNZIPODD8 a, a
    u64 all = simd.GET64 a
    RET all
}

// A made-up word of 3 to 6 letters from a to p, the first in the lowest byte and their number in the highest one. Every
// letter is a roll, so they are all made at once and the ones that are too many are cut off.
fn num.word(*self):u64 {
    num x = self.roll()
    num size = 3 + (x >> 30)
    u64 letters = (tops(x) & 0x0f0f0f0f0f0f0f0f) + 0x6161616161616161
    *self = leap(x, size)
    return letters & ((1 << size as u64 * 8) - 1) | size as u64 << 56
}

// The bytes in the other order. Files and networks keep the highest byte of a number in front.
#inline always
asm flip(u64 x):u64 {
    x = bits.BSWAP64 x
    RET x
}

// Bytes that more than one job looks for.
const NEWLINE = 10
const SPACE = 32
const QUOTE = 34
const OPEN = 40
const CLOSE = 41
const STAR = 42
const PLUS = 43
const COMMA = 44
const DASH = 45
const ZERO = 48
const COLON = 58
const BAR = 124

// Text that is written from front to back.
type text_t = [u8]

// Empty text with room for so many bytes, and the 8 that text_t.word writes at once.
fn text(num room):text_t {
    var out = blank<u8>(room + 8) as text_t
    out.more(-out.len())
    return out
}

// Makes the text longer, or shorter, and gives the place behind the old end.
fn text_t.more(*self, int size):anyptr {
    var header = self as anyptr as ptr<vec_header_t>
    header.length += size
    return header.data + (header.length - size) as anyptr
}

fn text_t.put(*self, string s) { libc.memcpy(self.more(s.len()), s.ref(), s.len() as u64) }

// Writes eight bytes, of which the first `size` count.
fn text_t.write(*self, int size, u64 bytes) { *(self.more(size) as ptr<u64>) = bytes }

fn text_t.word(*self, u64 word) { self.write((word >> 56) as int, word) }

// The last digits of n, with zeros in front when it has less.
fn text_t.digits(*self, num n, num size) {
    self.more(size as int)
    for i in 1..(size as int + 1) {
        (*self)[self.len() - i] = (ZERO + n % 10) as u8
        n /= 10
    }
}

fn text_t.number(*self, num n) {
    num size = 1
    for num rest = n / 10; rest > 0; rest /= 10 { size += 1 }
    self.digits(n, size)
}

// The text as a string, with a 0 behind it, as the functions of C want it.
fn text_t.view(*self):string {
    *(self.more(0) as ptr<u8>) = 0
    return *(self as anyptr as ptr<string>)
}

// FNV-1a.
fn string.hash(*self):num {
    num hash = 2166136261
    for c in *self { hash = (hash ^ c as num) * 16777619 }
    return hash
}

// Text that is read from front to back.
type reader_t = struct {
    string text
    int at
}

fn reader_t.take(*self):u8 {
    self.at += 1
    return self.text[self.at - 1]
}

// The next byte that says something: no blank, no comma and no colon.
fn reader_t.next(*self):u8 {
    u8 c = self.take()
    for c == SPACE || c == COMMA || c == COLON { c = self.take() }
    return c
}

fn reader_t.number(*self):num {
    u8 c = self.next()
    num value = 0
    for c - ZERO < 10 {
        value = value * 10 + (c - ZERO) as num
        c = self.take()
    }
    self.at -= 1
    return value
}

// What comes before the next byte like this one, which is read too.
fn reader_t.until(*self, u8 end):string {
    int start = self.at
    int stop = start
    for self.text[stop] != end { stop += 1 }
    self.at = stop + 1
    return self.text[start..stop]
}

// Runs the one of these jobs that the question names.
macro run(ident name, ident n, ...[ident] jobs) -> {
    [syntax_t] lines = []
    for job in jobs {
        lines.push(quote { if libc.strcmp($name, $(@stringify(job)).to_cstr()) == 0 { return $job($n[0], $n[1], $n[2]) } })
    }
    return lines
}

// The answer to a question such as `life 2774813107 16 4`.
pub fn answer(libc.cstr line):num {
    if pool == null {
        pool = arena.init(1 << 23)
        num times = 1
        num plus = 0
        for i in 0..8 {
            times *= 1664525
            leaps[i] = times
            leaps[i + 8] = plus.roll()
        }
    }
    pool.reset()
    var name = libc.strsep(&line, ' '.to_cstr())
    [num;3] n = []
    for i in 0..3 { n[i] = libc.strtoul(line, &line as anyptr, 10) as num }
    @run(name, n, mix, nbody, matrix, sieve, sort, words, route, life, trees, shapes, lru, snapshots, parse, vm, markdown, squeeze, regex, json, digest, csv, dates, files, base64, bigint)
    return 0
}

pub fn main() {
    [u8;64] line = []
    var input = libc.fdopen(0, 'r'.to_cstr())
    for libc.fgets(&line as libc.cstr, 64, input) != null {
        num value = answer(&line as libc.cstr)
        for i in 0..8 {
            line[i] = '0123456789abcdef'[value >> 28]
            value <<= 4
        }
        line[8] = NEWLINE
        libc.write(1, &line as anyptr, 9)
    }
}

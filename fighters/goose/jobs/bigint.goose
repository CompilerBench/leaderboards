import .kit;

// A long number is its decimal digits, eight to a limb, the lowest limb first.
let LIMB: u64 = 100000000;

fn product(dice: Dice&) -> u32[>..] {
    var limbs: u32[>..] = [1];
    var left = dice.n;
    while left > 0 {
        // Four factors on each pass over the limbs, since each waits for its own carry only.
        var factors: u64[4] = [1; 4];
        for &factor in factors {
            if left == 0 { break; }
            factor = dice.roll() | 1;
            left--;
        }
        for _ in 5 { limbs.push(0); }
        var carries: u64[4] = [0; 4];
        for &limb in limbs {
            for k in 4 {
                let sum = limb * factors[k] + carries[k];
                limb = (sum % LIMB) as u32;
                carries[k] = sum / LIMB;
            }
        }
        while limbs.last() == 0 { limbs.pop(); }
    }
    limbs
}

// The sums of a column stay below the limit of a u64 for up to 1800 limbs.
fn multiply(a: u32[:], b: u32[:]) -> u64[>..] {
    assert(a.len < 1800);
    var sums: u64[>..] = [];
    sums.resize(a.len + b.len, 0);
    for x, i in a {
        let row = sums[i..][..b.len];
        for y, k in b { row[k] += (x as u64) * y; }
    }
    var carry: u64 = 0;
    for &sum in sums {
        carry += sum;
        sum = carry % LIMB;
        carry /= LIMB;
    }
    while sums.last() == 0 { sums.pop(); }
    sums
}

fn run(_: Job.bigint, dice: Dice&) -> u32 {
    var total: u32 = 0;
    for _ in dice.rounds {
        let a = product(dice);
        var b = product(dice);
        b[0] += 1;
        let limbs = multiply(a, b);
        var text = str(limbs.last());
        each_rev(limbs[..limbs.len - 1]) { text.format_uint(it, 10, 8, '0'); };
        total = total * 31 + fnv(text);
    }
    total
}

import .kit;

// A leaf stands for the byte `id`. A fork has the places of its two halves.
struct Twig { count: u32, id: u32, left: u32 = 0, right: u32 = 0 }
struct Bits { bits: u32, size: u32 }

// The last twig is the root.
fn plant(data: u8[:]) -> Twig[>..] {
    var counts: u32[256] = [0; 256];
    for byte in data { counts[byte] += 1; }
    var twigs: Twig[>..] = [];
    var heap:  u32[>..]  = [];
    fn add(twig: Twig) {
        twigs.push(twig);
        heap_push(heap, twigs.len as u32 - 1, first);
    }
    fn first(a: u32, b: u32) -> bool {
        let p .= twigs[a];
        let q .= twigs[b];
        p.count < q.count || p.count == q.count && p.id < q.id
    }
    for count, id in counts { if count > 0 { add(Twig { count, id as u32, .. }); } }
    for made in 256..255 + twigs.len {
        let left = heap_pop(heap, first);
        let right = heap_pop(heap, first);
        add(Twig { twigs[left].count + twigs[right].count, made as u32, left, right });
    }
    twigs
}

fn run(_: Job.squeeze, dice: Dice&) -> u32 {
    var data: u8[>..] = [];
    for _ in dice.n { data.push(((dice.roll() & dice.roll()) >> 28) as u8); }
    let twigs = plant(data);
    var table = [Bits { 0, 0 }; 256];
    recursive fn codes(at: u32, bits: u32, size: u32) {
        let twig = twigs[at];
        if twig.id < 256 { table[twig.id] = Bits { bits, size }; return; }
        codes(twig.left, bits << 1, size + 1);
        codes(twig.right, bits << 1 | 1, size + 1);
    }
    let root = twigs.len as u32 - 1;
    codes(root, 0, 0);

    var packed: u8[>..] = [];
    var hold:   u64     = 0;
    var held:   u32     = 0;
    var total:  u32     = 0;
    for byte in data {
        let code = table[byte];
        hold = hold << code.size | code.bits;
        held += code.size;
        total += code.size;
        while held >= 8 {
            held -= 8;
            packed.push((hold >> held & 255) as u8);
        }
    }
    if held > 0 { packed.push((hold << 8 - held & 255) as u8); }

    var back: u8[>..] = [];
    var at = root;
    for i in total {
        let twig .= twigs[at];
        at = if packed[i >> 3] >> (7 - (i & 7)) & 1 > 0 { twig.right } else { twig.left };
        if twigs[at].id < 256 {
            back.push(twigs[at].id as u8);
            at = root;
        }
    }
    if back == data { fnv(packed) ^ total } else { 0 }
}

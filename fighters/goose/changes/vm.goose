import .kit;

let PROGRAM = """
get 0 push 1664525 mul push 1013904223 add set 0
get 0 push 13 shr push 255 and set 2
get 2 load get 0 xor push 5 rot get 2 store
get 1 get 2 load add set 1
get 3 push 4294967295 add set 3
get 3 jump 0 halt
""";

enum Op { push, get, set, load, store, add, mul, xor, and, shr, rot, jump, halt }
struct Code { op: Op, arg: u32 }

fn assemble(text: u8[:]) -> Code[>..] {
    var codes: Code[>..] = [];
    each_word(text) {
        let number, ok = parse_uint(it);
        if ok { codes.last().arg = number as u32; }
        const for <N, V> in variants<Op> { if it == N { codes.push(Code { V, 0 }); } }
    };
    codes
}

fn execute(codes: Code[:], slots: u32[4]&) -> u32 {
    var memory: u32[256]  = [0; 256];
    var stack:  u32[..16] = [];
    var at:     u32       = 0;
    loop {
        let code = codes[at];
        at++;
        match code.op {
            push => { stack.push(code.arg); },
            get => { stack.push(slots[code.arg]); },
            set => { slots[code.arg] = stack.pop(); },
            load => { stack.push(memory[stack.pop()]); },
            store => {
                let where = stack.pop();
                memory[where] = stack.pop();
            },
            jump => { if stack.pop() > 0 { at = code.arg; } },
            halt => { return slots[1]; },
            _ => {
                let b = stack.pop();
                let a .= stack.last();
                match code.op {
                    add => { a += b; },
                    mul => { a *= b; },
                    xor => { a ^= b; },
                    and => { a &= b; },
                    rot => { a = rotl(a, b); },
                    _ => { a >>= b; },
                }
            },
        }
    }
}

fn run(_: Job.vm, dice: Dice&) -> u32 {
    var slots = [dice.x, 0, 0, dice.n];
    execute(assemble(PROGRAM), slots)
}

import .kit;

enum Kind { Adder, Scaler, Turner, Counter, Mixer }
struct Shape { kind: Kind, state: u32 }

let KINDS = [Kind.Adder, Kind.Scaler, Kind.Turner, Kind.Counter, Kind.Mixer];

fn hit(_: Kind.Adder, state: u32&, x: u32) -> u32 {
    state += x;
    state >> 3
}

fn hit(_: Kind.Scaler, state: u32&, x: u32) -> u32 {
    state = (state ^ x) * 31;
    state >> 5
}

fn hit(_: Kind.Turner, state: u32&, x: u32) -> u32 {
    state = rotl(state, 5) + x;
    state
}

fn hit(_: Kind.Counter, state: u32&, x: u32) -> u32 {
    state += 1;
    state * x
}

fn hit(_: Kind.Mixer, state: u32&, x: u32) -> u32 {
    state = (state + x) ^ state >> 7;
    state >> 1
}

fn run(_: Job.shapes, dice: Dice&) -> u32 {
    var shapes: Shape[>..] = [];
    for _ in 1024 {
        let x = dice.roll();
        shapes.push(Shape { KINDS[x % 5], x });
    }
    var x = dice.x;
    for _ in dice.n {
        let shape .= shapes[x >> 12 & 1023];
        x = roll(x) ^ hit(shape.kind, shape.state, x);
    }
    for &shape in shapes { x = x * 33 + hit(shape.kind, shape.state, 1); }
    x
}

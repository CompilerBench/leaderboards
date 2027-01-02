import .kit;

// A whole tree is one run of bytes: a fork holds its two halves.
enum Tree { Leaf { value: u32 }, Fork { value: u32, left: Tree.., right: Tree.. } }

recursive fn grow(depth: u32, x: u32) -> Tree.. {
    if depth == 0 { return Tree.Leaf { x }; }
    let next = roll(x);
    return Tree.Fork { x, grow(depth - 1, next), grow(depth - 1, next + 1) };
}

recursive fn sum(tree: Tree..&) -> u32 {
    match tree {
        Leaf &l => l.value,
        Fork &f => (sum(f.left) * 31 ^ sum(f.right)) + f.value,
    }
}

fn run(_: Job.trees, dice: Dice&) -> u32 {
    let kept = grow(dice.n, dice.x);
    var total: u32 = 0;
    for r in dice.rounds {
        let tree = grow(dice.n, dice.x + r);
        total = total * 33 + sum(tree);
    }
    total ^ sum(kept)
}

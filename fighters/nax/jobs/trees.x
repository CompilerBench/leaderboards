mod jobs

// A complete tree, level by level: the branches of place i are at 2 * i and 2 * i + 1.
fn sprout(num depth, num x):[num] {
    var tree = blank<num>(2 << depth)
    tree[1] = x
    for i in 1..(tree.len() / 2) {
        x = tree[i]
        x.roll()
        tree[i * 2] = x
        tree[i * 2 + 1] = x + 1
    }
    return tree
}

// Adds the branches to their trees, from the leaves down to the root.
fn harvest([num] tree):num {
    for int i = tree.len() / 2 - 1; i > 0; i -= 1 { tree[i] += tree[i * 2] * 31 ^ tree[i * 2 + 1] }
    return tree[1]
}

fn trees(num seed, num depth, num rounds):num {
    var kept = sprout(depth, seed)
    num total = 0
    for r in 0..rounds { total = total * 33 + harvest(sprout(depth, seed + r)) }
    return total ^ harvest(kept)
}

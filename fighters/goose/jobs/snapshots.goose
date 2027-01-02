import .kit;

struct Node { key: u32, left: Node&<u32 in nodes>? = null, right: Node&<u32 in nodes>? = null }

var nodes: Node[>..] = [];

// Returns a new tree and leaves the old one as it was: they share what is the same.
recursive fn insert(node: Node?, key: u32) -> Node& {
    guard node else { return nodes.push(Node { key, .. }); }
    if key < node.key {
        let left .= insert(node.left, key);
        return nodes.push(Node { node.key, left, node.right });
    }
    if key > node.key {
        let right .= insert(node.right, key);
        return nodes.push(Node { node.key, node.left, right });
    }
    return node;
}

fn run(_: Job.snapshots, dice: Dice&) -> u32 {
    nodes.clear();
    var versions: (Node?)[>..] = [];
    var tree:     Node?        = null;
    for _ in dice.n {
        tree .= insert(tree, dice.roll() >> 12);
        versions.push(tree);
    }
    var total: u32 = 0;
    for _ in dice.n {
        var node .= versions[dice.roll() % dice.n];
        let key = dice.roll() >> 12;
        var last: u32 = 0;
        while node {
            last = node.key;
            if last == key { break; }
            node .= if key < last { node.left } else { node.right };
        }
        total = total * 31 + last;
    }
    total
}

mod jobs

// A node is one number: the key, then 22 bits each for where the left and the right child are. 0 is no child.
const CHILD = 4194303

fn snapshots(num dice, num n, num _):num {
    // Every version is a number too: where its root is. 0 is the empty tree.
    var nodes = blank<u64>(n * 40)
    u64 used = 1
    var versions = list<num>(0, n + 1)
    for i in 0..n {
        // The nodes on the way to the key are copied, one behind the other. All others are shared. At the end of the way
        // is a node with the key, or else a new one without children.
        u64 key = dice.roll() as u64 >> 12 << 44
        nodes[0] = key
        u64 old = versions[i] as u64
        versions[i + 1] = used as num
        for (nodes[old] ^ key) >> 44 > 0 {
            u64 node = nodes[old]
            u64 side = key < node ? 22 : 0
            old = node >> side & CHILD
            nodes[used] = node + (used + 1 - old << side)
            used += 1
        }
        nodes[used] = nodes[old]
        used += 1
    }
    num total = 0
    for i in 0..n {
        u64 at = versions[dice.roll() % n + 1] as u64
        u64 key = dice.roll() as u64 >> 12 << 44
        u64 node = 0
        for at > 0 && (node ^ key) >> 44 > 0 {
            node = nodes[at]
            at = (key < node ? node >> 22 : node) & CHILD
        }
        total.fold((node >> 44) as num)
    }
    return total
}

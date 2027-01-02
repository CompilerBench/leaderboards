package Jobs

import Arena

state SnapshotNode
{
	left: *SnapshotNode,
	right: *SnapshotNode,
	key: uint32
}

*SnapshotNode CreateSnapshotNode(arena: Arena, key: uint32, left: *SnapshotNode, right: *SnapshotNode)
{
	node := arena.Emplace<SnapshotNode>();
	node.key = key;
	node.left = left;
	node.right = right;
	return node;
}

*SnapshotNode InsertSnapshot(arena: Arena, root: *SnapshotNode, key: uint32)
{
	if (!root) return CreateSnapshotNode(arena, key, null, null);

	if (key < root.key)
	{
		left := InsertSnapshot(arena, root.left, key);
		return CreateSnapshotNode(arena, root.key, left, root.right);
	}
	else if (key > root.key)
	{
		right := InsertSnapshot(arena, root.right, key);
		return CreateSnapshotNode(arena, root.key, root.left, right);
	}

	return root;
}

uint32 SnapshotNode::FindNearest(key: uint32)
{
	nearest := uint32(0);
	node := this@;
	while (node && nearest != key)
	{
		nearest = node.key;
		if (key < nearest) node = node.left;
		else node = node.right;
	}
	return nearest;
}

uint32 Snapshots(seed: uint32, count: uint32)
{
	random := Random:{seed};
	arena := Arena();
	defer delete arena;
	snapshots := Allocator<*SnapshotNode>().Alloc(count);
	defer snapshots.Dealloc(count);

	root: *SnapshotNode = null;
	for (i .. count)
	{
		root = InsertSnapshot(arena, root, random.Next() >> 12);
		snapshots[i]~ = root;
	}

	hash := uint32(0);
	for (i .. count)
	{
		snapshot := snapshots[random.Next() % count]~;
		key := random.Next() >> 12;
		hash = HashCombine(hash, snapshot.FindNearest(key));
	}
	return hash;
}

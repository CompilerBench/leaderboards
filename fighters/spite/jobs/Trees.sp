package Jobs

import Arena

state TreeNode
{
	left: *TreeNode,
	right: *TreeNode,
	value: uint32
}

*TreeNode CreateTree(arena: Arena, depth: uint32, value: uint32)
{
	node := arena.Emplace<TreeNode>();
	node.value = value;
	if (!depth) return node;

	childValue := NextRandom(value);
	node.left = CreateTree(arena, depth - 1, childValue);
	node.right = CreateTree(arena, depth - 1, childValue + 1);
	return node;
}

uint32 TreeNode::Sum()
{
	if (!this.left) return this.value;
	return ((this.left.Sum() * 31) ^ this.right.Sum()) + this.value;
}

uint32 Trees(seed: uint32, depth: uint32, rounds: uint32)
{
	keptArena := Arena();
	defer delete keptArena;
	keptTree := CreateTree(keptArena, depth, seed);

	total := uint32(0);
	for (i .. rounds)
	{
		arena := Arena();
		tree := CreateTree(arena, depth, seed + i);
		total = total * 33 + tree.Sum();
		delete arena;
	}

	return total ^ keptTree.Sum();
}

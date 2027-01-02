package Jobs

ByteValueCount := 256;

state HuffmanNode
{
	left: *HuffmanNode,
	right: *HuffmanNode,
	weight: uint32,
	id: uint32
}

state HuffmanCode
{
	bits: uint32,
	bitCount: uint32
}

bool HuffmanNode::IsLighter(other: *HuffmanNode)
{
	if (this.weight != other.weight) return this.weight < other.weight;
	return this.id < other.id;
}

*HuffmanNode RemoveLightest(nodes: **HuffmanNode, count: uint)
{
	lightest := 0;
	for (i := 1 .. count)
	{
		if (nodes[i]~.IsLighter(nodes[lightest]~)) lightest = i;
	}

	removed := nodes[lightest]~;
	nodes[lightest]~ = nodes[count - 1]~;
	return removed;
}

*HuffmanNode CreateHuffmanTree(nodes: *HuffmanNode, data: string)
{
	bytes := data[0];
	for (i .. data.count) nodes[bytes[i]~ as ubyte].weight += 1;

	allocator := Allocator<*HuffmanNode>().Alloc(ByteValueCount);
	defer allocator.Dealloc(ByteValueCount);
	roots := allocator[0];
	rootCount := 0;
	for (i .. ByteValueCount)
	{
		nodes[i].id = i;
		if (!nodes[i].weight) continue;

		roots[rootCount]~ = nodes[i];
		rootCount += 1;
	}

	nodeCount := ByteValueCount;
	while (rootCount > 1)
	{
		node := nodes[nodeCount];
		node.id = nodeCount;
		node.left = RemoveLightest(roots, rootCount);
		node.right = RemoveLightest(roots, rootCount - 1);
		node.weight = node.left.weight + node.right.weight;

		rootCount -= 1;
		roots[rootCount - 1]~ = node;
		nodeCount += 1;
	}

	return roots[0]~;
}

AssignCodes(codes: *HuffmanCode, node: *HuffmanNode, bits: uint32, bitCount: uint32)
{
	if (!node.left)
	{
		codes[node.id].bits = bits;
		codes[node.id].bitCount = bitCount;
		return;
	}

	AssignCodes(codes, node.left, bits << 1, bitCount + 1);
	AssignCodes(codes, node.right, (bits << 1) | 1, bitCount + 1);
}

uint32 Compress(compressed: StringBuilder, data: string, codes: *HuffmanCode)
{
	bytes := data[0];
	buffer := uint32(0);
	bufferedCount := uint32(0);
	totalBitCount := uint32(0);
	for (i .. data.count)
	{
		code := codes[bytes[i]~ as ubyte];
		buffer = (buffer << code.bitCount) | code.bits;
		bufferedCount += code.bitCount;
		totalBitCount += code.bitCount;

		while (bufferedCount >= 8)
		{
			bufferedCount -= 8;
			compressed.AppendByte((buffer >> bufferedCount) as byte);
			buffer = buffer & ((uint32(1) << bufferedCount) - 1);
		}
	}

	if (bufferedCount) compressed.AppendByte((buffer << (8 - bufferedCount)) as byte);
	return totalBitCount;
}

Decompress(data: StringBuilder, compressed: string, bitCount: uint32, root: *HuffmanNode)
{
	bytes := compressed[0];
	node := root;
	for (i .. bitCount)
	{
		if (((bytes[i >> 3]~ as ubyte) >> (7 - (i & 7))) & 1) node = node.right;
		else node = node.left;

		if (!node.left)
		{
			data.AppendByte(node.id as byte);
			node = root;
		}
	}
}

uint32 Squeeze(seed: uint32, count: uint32)
{
	random := Random:{seed};
	data := StringBuilder();
	defer delete data;
	compressed := StringBuilder();
	defer delete compressed;
	decompressed := StringBuilder();
	defer delete decompressed;
	nodes := ZeroedAllocator<HuffmanNode>().Alloc(ByteValueCount * 2);
	defer nodes.Dealloc(ByteValueCount * 2);
	codes := ZeroedAllocator<HuffmanCode>().Alloc(ByteValueCount);
	defer codes.Dealloc(ByteValueCount);

	for (i .. count) data.AppendByte(((random.Next() & random.Next()) >> 28) as byte);

	root := CreateHuffmanTree(nodes[0], data.AsString());
	AssignCodes(codes[0], root, 0, 0);
	bitCount := Compress(compressed, data.AsString(), codes[0]);
	Decompress(decompressed, compressed.AsString(), bitCount, root);

	if (decompressed.AsString() != data.AsString()) return 0;
	return HashString(compressed.AsString()) ^ bitCount;
}

package Jobs

EdgesPerNode := 5;
RingEdgeCost := 200;
MaxDistance := uint32(0xFFFFFFFF);

state RouteEdge
{
	cost: uint32,
	node: uint32
}

state RouteQueue
{
	entries: Allocator<RouteEdge>,
	count: uint,
	capacity: uint
}

RouteQueue::(capacity: uint)
{
	this.entries.Alloc(capacity);
	this.count = 0;
	this.capacity = capacity;
}

RouteQueue::delete
{
	this.entries.Dealloc(this.capacity);
}

RouteQueue::Push(cost: uint32, node: uint32)
{
	entries := this.entries.ptr;
	index := this.count;
	this.count += 1;

	while (index > 0)
	{
		parent := (index - 1) / 2;
		if (entries[parent].cost <= cost) break;

		entries[index]~ = entries[parent]~;
		index = parent;
	}

	entries[index].cost = cost;
	entries[index].node = node;
}

RouteEdge RouteQueue::Pop()
{
	entries := this.entries.ptr;
	popped := RouteEdge:{entries[0].cost, entries[0].node};
	this.count -= 1;
	count := this.count;
	last := entries[count];

	index: uint = 0;
	child: uint = 1;
	while (child < count)
	{
		if (child + 1 < count && entries[child + 1].cost < entries[child].cost) child += 1;
		if (last.cost <= entries[child].cost) break;

		entries[index]~ = entries[child]~;
		index = child;
		child = index * 2 + 1;
	}

	entries[index]~ = last~;
	return popped;
}

Allocator<RouteEdge> CreateRandomEdges(random: Random, nodeCount: uint32)
{
	edges := Allocator<RouteEdge>().Alloc(nodeCount * EdgesPerNode);
	for (i .. nodeCount)
	{
		nodeEdges := edges[i * EdgesPerNode];
		for (j .. EdgesPerNode - 1)
		{
			nodeEdges[j].node = random.Next() % nodeCount;
			nodeEdges[j].cost = 1 + (random.Next() >> 24);
		}

		ringEdge := nodeEdges[EdgesPerNode - 1];
		ringEdge.node = (i + 1) % nodeCount;
		ringEdge.cost = RingEdgeCost;
	}
	return edges;
}

FindDistances(distances: *uint32, edges: *RouteEdge, nodeCount: uint32)
{
	queue := RouteQueue(nodeCount * EdgesPerNode + 1);
	defer delete queue;

	for (i .. nodeCount) distances[i]~ = MaxDistance;
	distances[0]~ = 0;
	queue.Push(0, 0);

	while (queue.count)
	{
		closest := queue.Pop();
		if (closest.cost > distances[closest.node]~) continue;

		nodeEdges := edges[closest.node * EdgesPerNode];
		for (i .. EdgesPerNode)
		{
			edge := nodeEdges[i];
			distance := closest.cost + edge.cost;
			if (distance < distances[edge.node]~)
			{
				distances[edge.node]~ = distance;
				queue.Push(distance, edge.node);
			}
		}
	}
}

uint32 Route(seed: uint32, nodeCount: uint32)
{
	random := Random:{seed};
	edges := CreateRandomEdges(random, nodeCount);
	defer edges.Dealloc(nodeCount * EdgesPerNode);
	distances := Allocator<uint32>().Alloc(nodeCount);
	defer distances.Dealloc(nodeCount);

	FindDistances(distances[0], edges[0], nodeCount);

	hash := uint32(0);
	for (i .. nodeCount) hash = HashCombine(hash, distances[i]~);

	return hash;
}

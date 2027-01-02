package Jobs

state Record
{
	key: uint32,
	id: uint32
}

bool IsRecordBefore(left: *Record, right: *Record)
{
	if (left.key != right.key) return left.key < right.key;
	return left.id > right.id;
}

uint32 Sort(seed: uint32, count: uint32)
{
	random := Random:{seed};
	allocator := Allocator<Record>().Alloc(count);
	defer allocator.Dealloc(count);
	records := allocator[0];
	for (i .. count)
	{
		records[i].key = random.Next() >> 20;
		records[i].id = i;
	}

	MergeSort<Record>(records, count, IsRecordBefore);

	hash := uint32(0);
	for (i .. count) hash = HashCombine(hash, records[i].id ^ records[i].key);

	return hash;
}

package Jobs

StepLife(cells: *byte, stepped: *byte, size: uint)
{
	for (y .. size)
	{
		row := cells[y * size];
		above := cells[((y + size - 1) % size) * size];
		below := cells[((y + 1) % size) * size];
		steppedRow := stepped[y * size];

		last := size - 1;
		left := above[last]~ + row[last]~ + below[last]~;
		center := above[0]~ + row[0]~ + below[0]~;
		for (x .. size)
		{
			next := x + 1;
			if (next == size) next = 0;

			right := above[next]~ + row[next]~ + below[next]~;
			count := left + center + right;
			steppedRow[x]~ = (count == 3 || (count == 4 && row[x]~ == 1)) as byte;
			left = center;
			center = right;
		}
	}
}

uint32 Life(seed: uint32, size: uint, rounds: uint32)
{
	count := size * size;
	random := Random:{seed};
	buffers := Allocator<byte>().Alloc(count * 2);
	defer buffers.Dealloc(count * 2);

	cells := buffers[0];
	stepped := buffers[count];
	for (i .. count) cells[i]~ = (random.Next() >> 30 == 0) as byte;

	for (i .. rounds)
	{
		StepLife(cells, stepped, size);
		previous := cells;
		cells = stepped;
		stepped = previous;
	}

	hash := uint32(0);
	for (i .. count) hash = HashCombine(hash, cells[i]~ as uint32);

	return hash;
}

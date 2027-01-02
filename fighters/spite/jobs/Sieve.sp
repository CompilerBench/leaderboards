package Jobs

uint32 Sieve(seed: uint32, count: uint32)
{
	max := (count + seed % 1000) as uint;
	allocator := ZeroedAllocator<bool>().Alloc(max + 1);
	defer allocator.Dealloc(max + 1);
	isComposite := allocator[0];

	hash := uint32(0);
	for (i := 2 .. max + 1)
	{
		if (isComposite[i]~) continue;

		hash = HashCombine(hash, i as uint32);
		multiple := i * i;
		while (multiple <= max)
		{
			isComposite[multiple]~ = true;
			multiple += i;
		}
	}
	return hash;
}

package Jobs

uint32 Mix(seed: uint32, steps: uint32)
{
	x := seed;
	for (i .. steps)
	{
		x = (x ^ (x >> 13)) * 1597334677;
		x = (x ^ (x >> 15)) + (i ^ 2654435761);
	}
	return x;
}

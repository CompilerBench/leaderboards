package Jobs

Allocator<float> CreateRandomMatrix(random: Random, size: uint)
{
	count := size * size;
	matrix := Allocator<float>().Alloc(count);
	for (i .. count) matrix[i]~ = ((random.Next() >> 8) % 1000) as float;

	return matrix;
}

Allocator<float> Transpose(matrix: Allocator<float>, size: uint)
{
	transposed := Allocator<float>().Alloc(size * size);
	for (y .. size)
	{
		for (x .. size) transposed[x * size + y]~ = matrix[y * size + x]~;
	}

	return transposed;
}

float DotProduct(left: *float, right: *float, count: uint)
{
	sum := 0.0;
	for (i .. count) sum += left[i]~ * right[i]~;

	return sum;
}

uint32 Matrix(seed: uint32, size: uint)
{
	count := size * size;
	random := Random:{seed};
	left := CreateRandomMatrix(random, size);
	defer left.Dealloc(count);
	right := CreateRandomMatrix(random, size);
	defer right.Dealloc(count);
	columns := Transpose(right, size);
	defer columns.Dealloc(count);

	hash := uint32(0);
	for (y .. size)
	{
		row := left[y * size];
		for (x .. size)
		{
			value := DotProduct(row, columns[x * size], size);
			hash = HashCombine(hash, (value as int) as uint32);
		}
	}
	return hash;
}

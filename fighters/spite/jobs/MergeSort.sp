package Jobs

import Math

SortedRunCount: uint = 8;

InsertionSort<Type>(items: *Type, count: uint, isBefore: ::bool(*Type, *Type))
{
	item := Type();
	for (i := 1 .. count)
	{
		if (!isBefore(items[i], items[i - 1])) continue;

		item = items[i]~;
		index := i;
		while (index > 0 && isBefore(item@, items[index - 1]))
		{
			items[index]~ = items[index - 1]~;
			index -= 1;
		}
		items[index]~ = item;
	}
}

MergeRuns<Type>(src: *Type, dst: *Type, mid: uint, end: uint, isBefore: ::bool(*Type, *Type))
{
	left := src;
	leftEnd := src[mid];
	right := leftEnd;
	rightEnd := src[end];
	while (left != leftEnd && right != rightEnd)
	{
		if (isBefore(right, left))
		{
			dst~ = right~;
			right = right[1];
		}
		else
		{
			dst~ = left~;
			left = left[1];
		}
		dst = dst[1];
	}

	leftSize := (leftEnd as *byte - left as *byte) as uint;
	copy_bytes(dst, left, leftSize);
	copy_bytes(dst as *byte + leftSize, right, (rightEnd as *byte - right as *byte) as uint);
}

MergeSort<Type>(items: *Type, count: uint, isBefore: ::bool(*Type, *Type))
{
	buffer := Allocator<Type>().Alloc(count);
	defer buffer.Dealloc(count);

	start: uint = 0;
	while (start < count)
	{
		InsertionSort<Type>(items[start], Math.UMin(SortedRunCount, count - start), isBefore);
		start += SortedRunCount;
	}

	src := items;
	dst := buffer[0];
	width := SortedRunCount;
	while (width < count)
	{
		start = 0;
		while (start < count)
		{
			mid := Math.UMin(width, count - start);
			end := Math.UMin(width * 2, count - start);
			MergeRuns<Type>(src[start], dst[start], mid, end, isBefore);
			start += width * 2;
		}

		merged := dst;
		dst = src;
		src = merged;
		width *= 2;
	}

	if (src != items) copy_bytes(items, src, count * #sizeof Type);
}

package Jobs

MaxWordLength := 6;

uint32 NextRandom(value: uint32) => value * 1664525 + 1013904223;

uint32 HashCombine(hash: uint32, value: uint32) => hash * 31 + value;

uint32 HashString(str: string)
{
	hash := uint32(2166136261);
	chars := str[0] as *ubyte;
	for (i .. str.count) hash = (hash ^ chars[i]~) * 16777619;

	return hash;
}

bool AreStringsEqual(left: string, right: string)
{
	return left.count == right.count && memcmp(left[0], right[0], left.count) == 0;
}

state Random
{
	value: uint32
}

uint32 Random::Next()
{
	this.value = NextRandom(this.value);
	return this.value;
}

string Random::Word(buffer: *byte)
{
	value := this.Next();
	count := 3 + (value >> 30);
	for (i .. count)
	{
		value = NextRandom(value);
		buffer[i]~ = ('a' + ((value >> 24) & 15)) as byte;
	}

	this.value = value;
	return string(count, buffer);
}

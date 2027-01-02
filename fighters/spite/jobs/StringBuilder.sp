package Jobs

import Math

state StringBuilder
{
	mem: Allocator<byte>,
	count: uint,
	capacity: uint
}

StringBuilder::delete
{
	this.mem.Dealloc(this.capacity);
}

StringBuilder::Reserve(count: uint)
{
	required := this.count + count;
	if (required <= this.capacity) return;

	capacity := Math.UMax(required, this.capacity * 2);
	this.mem.Resize(capacity, this.capacity);
	this.capacity = capacity;
}

StringBuilder::AppendByte(char: byte)
{
	if (this.count == this.capacity) this.Reserve(1);

	this.mem.ptr[this.count]~ = char;
	this.count += 1;
}

StringBuilder::Append(str: string)
{
	this.Reserve(str.count);
	copy_bytes(this.mem[this.count], str[0], str.count);
	this.count += str.count;
}

StringBuilder::AppendUInt(value: uint)
{
	digits := [20]byte;
	index := 20;
	while (true)
	{
		index -= 1;
		digits[index] = ('0' + value % 10) as byte;
		value /= 10;
		if (!value) break;
	}
	this.Append(string(20 - index, digits[index]@));
}

StringBuilder::AppendWord(random: Random)
{
	this.Reserve(MaxWordLength);
	this.count += random.Word(this.mem[this.count]).count;
}

StringBuilder::Clear()
{
	this.count = 0;
}

string StringBuilder::AsString() => string(this.count, this.mem[0]);

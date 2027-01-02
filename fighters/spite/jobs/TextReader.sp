package Jobs

extern
{
	#link linux "libc";
	#link windows "msvcrt";

	*byte memchr(data: *byte, char: int32, count: uint);
}

state TextReader
{
	curr: *byte,
	end: *byte
}

TextReader::(text: string)
{
	this.curr = text[0];
	this.end = text[text.count];
}

bool TextReader::IsDone() => this.curr == this.end;

byte TextReader::Peek()
{
	if (this.curr == this.end) return 0;
	return this.curr~;
}

TextReader::SkipSpaces()
{
	while (this.curr != this.end && this.curr~ == ' ') this.curr += 1;
}

bool TextReader::Consume(char: byte)
{
	curr := this.curr;
	while (curr != this.end)
	{
		next := curr~;
		curr += 1;
		if (next == char)
		{
			this.curr = curr;
			return true;
		}
		if (next != ' ') return false;
	}
	return false;
}

string TextReader::ReadUntil(delim: byte)
{
	start := this.curr;
	found := memchr(start, delim, (this.end - start) as uint);
	if (found) this.curr = found;
	else this.curr = this.end;

	return string((this.curr - start) as uint, start);
}

uint32 TextReader::ReadUInt()
{
	this.SkipSpaces();

	curr := this.curr;
	value := uint32(0);
	while (curr != this.end && curr~ >= '0' && curr~ <= '9')
	{
		value = value * 10 + (curr~ - '0');
		curr += 1;
	}
	this.curr = curr;
	return value;
}

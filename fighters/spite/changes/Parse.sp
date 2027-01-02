package Jobs

MaxParenDepth := 8;
DivideByZeroValue := uint32(0xDEAD);

operators := [" + ", " - ", " * ", " / "];

AppendExpression(text: StringBuilder, random: Random, count: uint32)
{
	depth := 0;
	for (i .. count)
	{
		if (i) text.Append(operators[(random.Next() >> 28) & 3]);
		if (random.Next() >> 30 == 0 && depth < MaxParenDepth)
		{
			text.AppendByte('(');
			depth += 1;
		}

		value := random.Next();
		if (value >> 28) text.AppendUInt((value >> 8) & 0xFFFF);
		else text.AppendByte('x');

		if (random.Next() >> 30 == 0 && depth)
		{
			text.AppendByte(')');
			depth -= 1;
		}
	}
	for (i .. depth) text.AppendByte(')');
}

state ExpressionParser
{
	reader: TextReader,
	x: uint32,
	dividedByZero: bool
}

uint32 ExpressionParser::ParseFactor()
{
	if (this.reader.Consume('x')) return this.x;
	if (!this.reader.Consume('(')) return this.reader.ReadUInt();

	value := this.ParseExpression();
	this.reader.Consume(')');
	return value;
}

uint32 ExpressionParser::Divide(value: uint32, divisor: uint32)
{
	if (divisor) return value / divisor;

	this.dividedByZero = true;
	return 0;
}

uint32 ExpressionParser::ParseTerm()
{
	value := this.ParseFactor();
	while (true)
	{
		if (this.reader.Consume('*')) value *= this.ParseFactor();
		else if (this.reader.Consume('/')) value = this.Divide(value, this.ParseFactor());
		else break;
	}
	return value;
}

uint32 ExpressionParser::ParseExpression()
{
	value := this.ParseTerm();
	while (true)
	{
		if (this.reader.Consume('+')) value += this.ParseTerm();
		else if (this.reader.Consume('-')) value -= this.ParseTerm();
		else break;
	}
	return value;
}

uint32 Parse(seed: uint32, count: uint32, rounds: uint32)
{
	random := Random:{seed};
	text := StringBuilder();
	defer delete text;
	AppendExpression(text, random, count);

	hash := uint32(0);
	for (i .. rounds)
	{
		parser := ExpressionParser();
		parser.reader = TextReader(text.AsString());
		parser.x = seed + i;

		value := parser.ParseExpression();
		if (parser.dividedByZero) value = DivideByZeroValue;
		hash = hash * 33 + value;
	}
	return hash;
}

package Jobs

state Person
{
	tags := []string,
	name: string,
	id: uint32,
	score: uint32,
	isGood: bool
}

AppendQuotedWord(text: StringBuilder, random: Random)
{
	text.AppendByte('"');
	text.AppendWord(random);
	text.AppendByte('"');
}

AppendPerson(text: StringBuilder, random: Random, id: uint32)
{
	text.Append('{"id": ');
	text.AppendUInt(id);
	text.Append(', "name": ');
	AppendQuotedWord(text, random);
	text.Append(', "score": ');
	text.AppendUInt(random.Next() >> 12);
	text.Append(', "good": ');
	if (random.Next() >> 31) text.Append("true");
	else text.Append("false");

	text.Append(', "tags": [');
	tagCount := random.Next() >> 30;
	for (i .. tagCount)
	{
		if (i) text.Append(", ");
		AppendQuotedWord(text, random);
	}
	text.Append("]}");
}

string ParseJSONString(reader: TextReader)
{
	reader.Consume('"');
	str := reader.ReadUntil('"');
	reader.Consume('"');
	return str;
}

bool ParseJSONBoolean(reader: TextReader)
{
	value := reader.Consume('t');
	reader.ReadUntil('e');
	reader.Consume('e');
	return value;
}

ParseJSONTags(reader: TextReader, tags: []string)
{
	reader.Consume('[');
	while (!reader.Consume(']'))
	{
		tags.Add(ParseJSONString(reader));
		reader.Consume(',');
	}
}

Person ParseJSONPerson(reader: TextReader)
{
	person := Person();
	reader.Consume('{');
	while (!reader.Consume('}'))
	{
		memberName := ParseJSONString(reader);
		reader.Consume(':');

		if (memberName == "id") person.id = reader.ReadUInt();
		else if (memberName == "name") person.name = ParseJSONString(reader);
		else if (memberName == "score") person.score = reader.ReadUInt();
		else if (memberName == "good") person.isGood = ParseJSONBoolean(reader);
		else if (memberName == "tags") ParseJSONTags(reader, person.tags);
		reader.Consume(',');
	}
	return person;
}

uint32 Json(seed: uint32, count: uint32)
{
	random := Random:{seed};
	text := StringBuilder();
	defer delete text;
	text.AppendByte('[');
	for (i .. count)
	{
		if (i) text.Append(", ");
		AppendPerson(text, random, i);
	}
	text.AppendByte(']');

	people := []Person;
	defer delete people;
	reader := TextReader(text.AsString());
	reader.Consume('[');
	while (!reader.Consume(']'))
	{
		people.Add(ParseJSONPerson(reader));
		reader.Consume(',');
	}

	hash := uint32(0);
	for (person in people)
	{
		hash = HashCombine(hash, person.id + (person.name.count + person.tags.count) as uint32);
		if (person.isGood) hash += person.score;
		delete person.tags;
	}
	return hash;
}

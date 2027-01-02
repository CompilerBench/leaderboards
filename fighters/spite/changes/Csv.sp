package Jobs

missingAmount := "n/a";
cities := ["cairo", "lima", "oslo", "tokyo"];

AppendCsvField(text: StringBuilder, field: string)
{
	needsQuotes := false;
	for (i .. field.count)
	{
		char := field[i]~;
		if (char == ',' || char == '"' || char == '\n') needsQuotes = true;
	}

	if (!needsQuotes)
	{
		text.Append(field);
		return;
	}

	text.AppendByte('"');
	for (i .. field.count)
	{
		char := field[i]~;
		if (char == '"') text.AppendByte('"');
		text.AppendByte(char);
	}
	text.AppendByte('"');
}

AppendCsvRow(text: StringBuilder, note: StringBuilder, random: Random)
{
	text.Append(cities[random.Next() >> 30]);
	text.AppendByte(',');

	note.Clear();
	hasQuote := random.Next() >> 31;
	note.AppendWord(random);
	if (hasQuote)
	{
		note.Append(', "');
		note.AppendWord(random);
		note.AppendByte('"');
	}
	AppendCsvField(text, note.AsString());

	text.AppendByte(',');
	amount := random.Next() >> 20;
	if (random.Next() >> 29) text.AppendUInt(amount);
	else text.Append(missingAmount);
	text.AppendByte('\n');
}

ReadCsvField(reader: TextReader, field: StringBuilder)
{
	field.Clear();
	isQuoted := false;
	while (!reader.IsDone())
	{
		char := reader.curr~;
		reader.curr += 1;
		if (char == '"')
		{
			if (isQuoted && reader.Peek() == '"')
			{
				field.AppendByte('"');
				reader.curr += 1;
			}
			else isQuoted = !isQuoted;
		}
		else if (!isQuoted && (char == ',' || char == '\n')) return;
		else field.AppendByte(char);
	}
}

int FindCity(name: string)
{
	for (i .. 4)
	{
		if (cities[i] == name) return i;
	}
	return -1;
}

uint32 Csv(seed: uint32, count: uint32)
{
	random := Random:{seed};
	text := StringBuilder();
	defer delete text;
	city := StringBuilder();
	defer delete city;
	note := StringBuilder();
	defer delete note;
	amount := StringBuilder();
	defer delete amount;

	text.Append("city,note,amount\n");
	for (i .. count) AppendCsvRow(text, note, random);

	totals := [4]uint32;
	for (i .. 4) totals[i] = 0;
	missingRows := []uint32;
	defer delete missingRows;
	row := uint32(0);

	reader := TextReader(text.AsString());
	reader.ReadUntil('\n');
	reader.Consume('\n');
	while (!reader.IsDone())
	{
		ReadCsvField(reader, city);
		ReadCsvField(reader, note);
		ReadCsvField(reader, amount);

		row += 1;
		if (amount.AsString() == missingAmount)
		{
			missingRows.Add(row);
			continue;
		}

		index := FindCity(city.AsString());
		totals[index] += StringToInt(amount.AsString()) + note.count;
	}

	hash := uint32(0);
	for (i .. 4) hash = HashCombine(hash, totals[i]);
	for (missingRow in missingRows) hash = HashCombine(hash, missingRow);

	return hash;
}

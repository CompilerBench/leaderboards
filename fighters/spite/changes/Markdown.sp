package Jobs

enum SpanKind: uint32
{
	Bold,
	Code,
	LessThan,
	Ampersand
}

enum BlockKind: uint32
{
	Heading,
	FirstItem,
	SecondItem,
	ThirdItem,
	Empty,
	TableRow
}

AppendSpan(text: StringBuilder, random: Random)
{
	switch ((random.Next() >> 28) as SpanKind)
	{
		case (SpanKind.Bold)
		{
			text.Append("**");
			text.AppendWord(random);
			text.Append("**");
		}
		case (SpanKind.Code)
		{
			text.AppendByte('`');
			text.AppendWord(random);
			text.AppendByte('`');
		}
		case (SpanKind.LessThan) text.AppendByte('<');
		case (SpanKind.Ampersand) text.AppendByte('&');
		default text.AppendWord(random);
	}
}

AppendSpans(text: StringBuilder, random: Random)
{
	count := 3 + (random.Next() >> 29);
	for (i .. count)
	{
		if (i) text.AppendByte(' ');
		AppendSpan(text, random);
	}
}

AppendTableRow(text: StringBuilder, random: Random)
{
	count := 2 + (random.Next() >> 31);
	text.AppendByte('|');
	for (i .. count)
	{
		text.AppendByte(' ');
		AppendSpans(text, random);
		text.Append(" |");
	}
}

AppendBlock(text: StringBuilder, random: Random)
{
	kind := (random.Next() >> 29) as BlockKind;
	switch (kind)
	{
		case (BlockKind.Empty) return;
		case (BlockKind.TableRow)
		{
			AppendTableRow(text, random);
			return;
		}
		case (BlockKind.Heading)
		{
			level := 1 + (random.Next() >> 30) % 3;
			for (i .. level) text.AppendByte('#');
			text.AppendByte(' ');
		}
		case (BlockKind.FirstItem) text.Append("- ");
		case (BlockKind.SecondItem) text.Append("- ");
		case (BlockKind.ThirdItem) text.Append("- ");
	}
	AppendSpans(text, random);
}

RenderSpans(html: StringBuilder, line: string)
{
	isBold := false;
	isCode := false;
	reader := TextReader(line);
	while (!reader.IsDone())
	{
		char := reader.curr~;
		reader.curr += 1;
		switch (char)
		{
			case ('*')
			{
				reader.curr += 1;
				isBold = !isBold;
				if (isBold) html.Append("<b>");
				else html.Append("</b>");
			}
			case ('`')
			{
				isCode = !isCode;
				if (isCode) html.Append("<code>");
				else html.Append("</code>");
			}
			case ('<') html.Append("&lt;");
			case ('&') html.Append("&amp;");
			default html.AppendByte(char);
		}
	}
}

RenderHeading(html: StringBuilder, line: string)
{
	level := 0;
	while (line[level]~ == '#') level += 1;

	html.Append("<h");
	html.AppendUInt(level);
	html.AppendByte('>');
	RenderSpans(html, string(line.count - level - 1, line[level + 1]));
	html.Append("</h");
	html.AppendUInt(level);
	html.Append(">\n");
}

RenderTableRow(html: StringBuilder, line: string)
{
	html.Append("<tr>");
	reader := TextReader(line);
	reader.Consume('|');
	while (!reader.IsDone())
	{
		reader.SkipSpaces();
		cell := reader.ReadUntil('|');
		cell.count -= 1;
		reader.Consume('|');

		html.Append("<td>");
		RenderSpans(html, cell);
		html.Append("</td>");
	}
	html.Append("</tr>\n");
}

RenderLine(html: StringBuilder, line: string)
{
	if (!line.count) return;

	if (line.StartsWith("- "))
	{
		html.Append("<li>");
		RenderSpans(html, string(line.count - 2, line[2]));
		html.Append("</li>\n");
	}
	else if (line.StartsWith("| ")) RenderTableRow(html, line);
	else if (line.StartsWith("#")) RenderHeading(html, line);
	else
	{
		html.Append("<p>");
		RenderSpans(html, line);
		html.Append("</p>\n");
	}
}

RenderMarkdown(html: StringBuilder, text: string)
{
	isInList := false;
	isInTable := false;
	reader := TextReader(text);
	while (!reader.IsDone())
	{
		line := reader.ReadUntil('\n');
		if (!reader.IsDone()) reader.curr += 1;

		isItem := line.StartsWith("- ");
		isRow := line.StartsWith("| ");
		if (!isItem && isInList) html.Append("</ul>\n");
		if (!isRow && isInTable) html.Append("</table>\n");
		if (isItem && !isInList) html.Append("<ul>\n");
		if (isRow && !isInTable) html.Append("<table>\n");
		isInList = isItem;
		isInTable = isRow;
		RenderLine(html, line);
	}
	if (isInList) html.Append("</ul>\n");
	if (isInTable) html.Append("</table>\n");
}

uint32 Markdown(seed: uint32, count: uint32)
{
	random := Random:{seed};
	text := StringBuilder();
	defer delete text;
	html := StringBuilder();
	defer delete html;

	for (i .. count)
	{
		if (i) text.AppendByte('\n');
		AppendBlock(text, random);
	}

	RenderMarkdown(html, text.AsString());
	return HashString(html.AsString());
}

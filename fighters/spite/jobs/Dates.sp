package Jobs

EpochYear := 1970;

daysPerMonth := [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

state Date
{
	year: int,
	month: int,
	day: int
}

bool IsLeapYear(year: int) => (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;

int DaysInYear(year: int)
{
	if (IsLeapYear(year)) return 366;
	return 365;
}

int DaysInMonth(year: int, month: int)
{
	if (month == 2 && IsLeapYear(year)) return 29;
	return daysPerMonth[month - 1];
}

Date DateFromDays(days: int)
{
	date := Date();
	date.year = EpochYear;
	while (days >= DaysInYear(date.year))
	{
		days -= DaysInYear(date.year);
		date.year += 1;
	}

	date.month = 1;
	while (days >= DaysInMonth(date.year, date.month))
	{
		days -= DaysInMonth(date.year, date.month);
		date.month += 1;
	}

	date.day = days + 1;
	return date;
}

int Date::ToDays()
{
	days := this.day - 1;
	for (year := EpochYear .. this.year) days += DaysInYear(year);
	for (month := 1 .. this.month) days += DaysInMonth(this.year, month);

	return days;
}

AppendTwoDigits(text: StringBuilder, value: int)
{
	if (value < 10) text.AppendByte('0');
	text.AppendUInt(value);
}

AppendDate(text: StringBuilder, date: Date)
{
	text.AppendUInt(date.year);
	text.AppendByte('-');
	AppendTwoDigits(text, date.month);
	text.AppendByte('-');
	AppendTwoDigits(text, date.day);
}

Date ParseDate(text: string)
{
	reader := TextReader(text);
	date := Date();
	date.year = reader.ReadUInt();
	reader.Consume('-');
	date.month = reader.ReadUInt();
	reader.Consume('-');
	date.day = reader.ReadUInt();
	return date;
}

uint32 Dates(seed: uint32, count: uint32)
{
	random := Random:{seed};
	text := StringBuilder();
	defer delete text;

	hash := uint32(0);
	for (i .. count)
	{
		days := (random.Next() % 40000) as int;
		text.Clear();
		AppendDate(text, DateFromDays(days));

		parsed := ParseDate(text.AsString());
		if (parsed.ToDays() != days) return 0;

		weekday := (days + 3) % 7 + 1;
		text.AppendByte(' ');
		text.AppendUInt(weekday);
		hash = HashCombine(hash, HashString(text.AsString()));
	}
	return hash;
}

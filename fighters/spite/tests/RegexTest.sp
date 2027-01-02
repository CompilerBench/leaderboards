package Tests

import Jobs

TestRegex()
{
	Expect("regex 1", Jobs.Regex(1, 50), 0x87205c18);
	Expect("regex 9", Jobs.Regex(9, 50), 0x6b5d1a4e);
	Expect("regex 2026", Jobs.Regex(2026, 50), 0x09eb6b7f);
}

package Tests

import Jobs

TestDates()
{
	Expect("dates 1", Jobs.Dates(1, 20), 0xcf77366d);
	Expect("dates 9", Jobs.Dates(9, 20), 0x10e41e19);
	Expect("dates 2026", Jobs.Dates(2026, 20), 0x02a64521);
}

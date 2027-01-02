package Tests

import Jobs

TestCsv()
{
	Expect("csv 1", Jobs.Csv(1, 20), 0x1ab336bb);
	Expect("csv 9", Jobs.Csv(9, 20), 0x0bbafe57);
	Expect("csv 2026", Jobs.Csv(2026, 20), 0x17b9509d);
}

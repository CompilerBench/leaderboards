package Tests

import Jobs

TestParse()
{
	Expect("parse 1", Jobs.Parse(1, 50, 2), 0x918887bd);
	Expect("parse 9", Jobs.Parse(9, 50, 2), 0x2f8d9551);
	Expect("parse 2026", Jobs.Parse(2026, 50, 2), 0x8cbe556f);
}

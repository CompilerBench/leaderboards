package Tests

import Jobs

TestBigint()
{
	Expect("bigint 1", Jobs.Bigint(1, 5, 2), 0xb8b10f3d);
	Expect("bigint 9", Jobs.Bigint(9, 5, 2), 0x0821646c);
	Expect("bigint 2026", Jobs.Bigint(2026, 5, 2), 0x9079bbb2);
}

package Tests

import Jobs

TestSort()
{
	Expect("sort 1", Jobs.Sort(1, 100), 0x4469fb69);
	Expect("sort 9", Jobs.Sort(9, 100), 0xf1ab87d8);
	Expect("sort 2026", Jobs.Sort(2026, 100), 0xd0eca2f6);
}

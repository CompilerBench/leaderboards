package Tests

import Jobs

TestShapes()
{
	Expect("shapes 1", Jobs.Shapes(1, 2000), 0xe1c9c808);
	Expect("shapes 9", Jobs.Shapes(9, 2000), 0xf7de4a34);
	Expect("shapes 2026", Jobs.Shapes(2026, 2000), 0x76c67dff);
}

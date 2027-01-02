package Tests

import Jobs

TestRoute()
{
	Expect("route 1", Jobs.Route(1, 50), 0x0121baa8);
	Expect("route 9", Jobs.Route(9, 50), 0x40d3c8e8);
	Expect("route 2026", Jobs.Route(2026, 50), 0x5f766293);
}

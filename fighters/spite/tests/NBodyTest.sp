package Tests

import Jobs

TestNBody()
{
	Expect("nbody 1", Jobs.NBody(1, 10), 0x00347cb1);
	Expect("nbody 9", Jobs.NBody(9, 10), 0x0034cda5);
	Expect("nbody 2026", Jobs.NBody(2026, 10), 0x0037d10c);
}

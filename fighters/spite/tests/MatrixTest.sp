package Tests

import Jobs

TestMatrix()
{
	Expect("matrix 1", Jobs.Matrix(1, 8), 0x1937b450);
	Expect("matrix 9", Jobs.Matrix(9, 8), 0x3716b440);
	Expect("matrix 2026", Jobs.Matrix(2026, 8), 0x26c7cb53);
}

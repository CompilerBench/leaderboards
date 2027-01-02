package Tests

import Jobs

TestLife()
{
	Expect("life 1", Jobs.Life(1, 16, 4), 0x63ecb126);
	Expect("life 9", Jobs.Life(9, 16, 4), 0x0d6b5feb);
	Expect("life 2026", Jobs.Life(2026, 16, 4), 0xcf00c721);
}

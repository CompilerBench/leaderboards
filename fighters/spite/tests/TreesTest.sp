package Tests

import Jobs

TestTrees()
{
	Expect("trees 1", Jobs.Trees(1, 4, 2), 0x1675ebf7);
	Expect("trees 9", Jobs.Trees(9, 4, 2), 0x176ad8af);
	Expect("trees 2026", Jobs.Trees(2026, 4, 2), 0xa72148fc);
}

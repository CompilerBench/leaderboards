package Tests

import Jobs

TestLru()
{
	Expect("lru 1", Jobs.Lru(1, 10, 200), 0xf352ff62);
	Expect("lru 9", Jobs.Lru(9, 10, 200), 0x8b90ff8e);
	Expect("lru 2026", Jobs.Lru(2026, 10, 200), 0x72c6d165);
}

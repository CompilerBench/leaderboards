package Tests

import Jobs

TestWords()
{
	Expect("words 1", Jobs.Words(1, 100), 0x2cf3dbba);
	Expect("words 9", Jobs.Words(9, 100), 0xb3284208);
	Expect("words 2026", Jobs.Words(2026, 100), 0xd96834a6);
}

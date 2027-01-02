package Tests

import Jobs

TestFiles()
{
	Expect("files 1", Jobs.Files(1, 20), 0x8540c784);
	Expect("files 9", Jobs.Files(9, 20), 0x49280aa7);
	Expect("files 2026", Jobs.Files(2026, 20), 0xf8275eee);
}

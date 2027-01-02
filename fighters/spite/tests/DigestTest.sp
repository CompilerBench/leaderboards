package Tests

import Jobs

TestDigest()
{
	Expect("digest 1", Jobs.Digest(1, 100, 3), 0x096af1d8);
	Expect("digest 9", Jobs.Digest(9, 100, 3), 0x26031f4c);
	Expect("digest 2026", Jobs.Digest(2026, 100, 3), 0xe3742221);
}

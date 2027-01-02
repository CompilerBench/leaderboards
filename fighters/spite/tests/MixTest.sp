package Tests

import Jobs

TestMix()
{
	Expect("mix 1", Jobs.Mix(1, 50), 0x18d7f22c);
	Expect("mix 9", Jobs.Mix(9, 50), 0xa3033a3c);
	Expect("mix 2026", Jobs.Mix(2026, 50), 0x8ba33c0d);
}

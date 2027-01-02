package Tests

import Jobs

TestSqueeze()
{
	Expect("squeeze 1", Jobs.Squeeze(1, 200), 0x49bb9b88);
	Expect("squeeze 9", Jobs.Squeeze(9, 200), 0x5bc7375a);
	Expect("squeeze 2026", Jobs.Squeeze(2026, 200), 0x42df79ba);
}

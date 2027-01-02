package Tests

import Jobs

TestBase64()
{
	Expect("base64 1", Jobs.Base64(1, 100), 0x591991d7);
	Expect("base64 9", Jobs.Base64(9, 100), 0xf282c169);
	Expect("base64 2026", Jobs.Base64(2026, 100), 0x0cf7e580);
}

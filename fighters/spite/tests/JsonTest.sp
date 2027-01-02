package Tests

import Jobs

TestJson()
{
	Expect("json 1", Jobs.Json(1, 20), 0xf791ede3);
	Expect("json 9", Jobs.Json(9, 20), 0x3b2fa895);
	Expect("json 2026", Jobs.Json(2026, 20), 0x23ed4cba);
}

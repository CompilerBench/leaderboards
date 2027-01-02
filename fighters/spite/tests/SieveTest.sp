package Tests

import Jobs

TestSieve()
{
	Expect("sieve 1", Jobs.Sieve(1, 1000), 0x0e64703d);
	Expect("sieve 9", Jobs.Sieve(9, 1000), 0xbe299b54);
	Expect("sieve 2026", Jobs.Sieve(2026, 1000), 0x6be20e43);
}

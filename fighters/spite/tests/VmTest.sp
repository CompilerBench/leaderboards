package Tests

import Jobs

TestVm()
{
	Expect("vm 1", Jobs.Vm(1, 50), 0xdda98940);
	Expect("vm 9", Jobs.Vm(9, 50), 0x7d1037e7);
	Expect("vm 2026", Jobs.Vm(2026, 50), 0x65ab6881);
}

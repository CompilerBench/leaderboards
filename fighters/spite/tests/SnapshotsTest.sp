package Tests

import Jobs

TestSnapshots()
{
	Expect("snapshots 1", Jobs.Snapshots(1, 50), 0xe171b969);
	Expect("snapshots 9", Jobs.Snapshots(9, 50), 0x099ec980);
	Expect("snapshots 2026", Jobs.Snapshots(2026, 50), 0x1c7081bd);
}

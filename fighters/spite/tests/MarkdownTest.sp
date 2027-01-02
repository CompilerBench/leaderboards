package Tests

import Jobs

TestMarkdown()
{
	Expect("markdown 1", Jobs.Markdown(1, 40), 0xadd0e289);
	Expect("markdown 9", Jobs.Markdown(9, 40), 0xcea4829b);
	Expect("markdown 2026", Jobs.Markdown(2026, 40), 0x2030048c);
}

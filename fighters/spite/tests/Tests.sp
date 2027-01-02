package Tests

failures := 0;

Expect(question: string, answer: uint32, want: uint32)
{
	if (answer == want) return;

	failures += 1;
	PrintLine("wrong answer: " + question);
}

int32 Tests()
{
	TestMix();
	TestNBody();
	TestMatrix();
	TestSieve();
	TestSort();
	TestWords();
	TestRoute();
	TestLife();
	TestTrees();
	TestShapes();
	TestLru();
	TestSnapshots();
	TestParse();
	TestVm();
	TestMarkdown();
	TestSqueeze();
	TestRegex();
	TestBigint();
	TestJson();
	TestDigest();
	TestCsv();
	TestBase64();
	TestDates();
	TestFiles();

	if (failures) return 1;
	PrintLine("ok");
	return 0;
}

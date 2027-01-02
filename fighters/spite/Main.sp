package Main

import Jobs

extern
{
	#link linux "libc";
	#link windows "msvcrt";

	int32 scanf(format: *byte, line: *byte);
	int32 sscanf(line: *byte, format: *byte, job: *byte, seed: *uint32, a: *uint32, b: *uint32);
	int32 printf(format: *byte, answer: uint32);
	int32 fflush(stream: *void);
	void exit(code: int32);
}

uint32 Run(job: string, seed: uint32, a: uint32, b: uint32)
{
	if (job == "mix") return Jobs.Mix(seed, a);
	if (job == "nbody") return Jobs.NBody(seed, a);
	if (job == "matrix") return Jobs.Matrix(seed, a);
	if (job == "sieve") return Jobs.Sieve(seed, a);
	if (job == "sort") return Jobs.Sort(seed, a);
	if (job == "words") return Jobs.Words(seed, a);
	if (job == "route") return Jobs.Route(seed, a);
	if (job == "life") return Jobs.Life(seed, a, b);
	if (job == "trees") return Jobs.Trees(seed, a, b);
	if (job == "shapes") return Jobs.Shapes(seed, a);
	if (job == "lru") return Jobs.Lru(seed, a, b);
	if (job == "snapshots") return Jobs.Snapshots(seed, a);
	if (job == "parse") return Jobs.Parse(seed, a, b);
	if (job == "vm") return Jobs.Vm(seed, a);
	if (job == "markdown") return Jobs.Markdown(seed, a);
	if (job == "squeeze") return Jobs.Squeeze(seed, a);
	if (job == "regex") return Jobs.Regex(seed, a);
	if (job == "bigint") return Jobs.Bigint(seed, a, b);
	if (job == "json") return Jobs.Json(seed, a);
	if (job == "digest") return Jobs.Digest(seed, a, b);
	if (job == "csv") return Jobs.Csv(seed, a);
	if (job == "base64") return Jobs.Base64(seed, a);
	if (job == "dates") return Jobs.Dates(seed, a);
	if (job == "files") return Jobs.Files(seed, a);

	exit(2);
	return 0;
}

int32 Main()
{
	lineFormat := " %255[^\n]";
	questionFormat := "%15s %u %u %u";
	answerFormat := "%08x\n";
	line := [256]byte;
	job := [16]byte;

	while (scanf(lineFormat[0], fixed line) == 1)
	{
		seed := uint32(0);
		a := uint32(0);
		b := uint32(0);
		sscanf(fixed line, questionFormat[0], fixed job, seed@, a@, b@);
		printf(answerFormat[0], Run(string(fixed job), seed, a, b));
		fflush(null);
	}

	return 0;
}

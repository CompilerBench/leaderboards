package Jobs

extern
{
	#link linux "libc";
	#link windows "msvcrt";

	*void fopen(path: *byte, mode: *byte);
	*byte fgets(buffer: *byte, size: int32, file: *void);
	uint fwrite(data: *byte, size: uint, count: uint, file: *void);
	int32 fclose(file: *void);
	int32 remove(path: *byte);
}

LineBufferSize := 64;

linesPath := "lines.txt";
writeMode := "wb";
readMode := "rb";

bool WriteTextFile(path: string, text: string)
{
	file := fopen(path[0], writeMode[0]);
	if (!file) return false;

	written := fwrite(text[0], 1, text.count, file);
	fclose(file);
	return written == text.count;
}

uint32 HashFileLines(path: string)
{
	file := fopen(path[0], readMode[0]);
	if (!file) return 0;
	defer fclose(file);

	buffer := [64]byte;
	hash := uint32(0);
	while (fgets(fixed buffer, LineBufferSize, file))
	{
		reader := TextReader(string(fixed buffer));
		hash = HashCombine(hash, HashString(reader.ReadUntil('\n')));
	}
	return hash;
}

uint32 Files(seed: uint32, count: uint32)
{
	random := Random:{seed};
	text := StringBuilder();
	defer delete text;
	for (i .. count)
	{
		text.AppendWord(random);
		text.AppendByte('\n');
	}

	if (!WriteTextFile(linesPath, text.AsString())) return 0;

	hash := HashFileLines(linesPath);
	remove(linesPath[0]);
	return hash;
}

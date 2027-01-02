package Jobs

import StrArena

int HashWord(word: string) => HashString(word) as int;

uint32 Words(seed: uint32, count: uint32)
{
	random := Random:{seed};
	strings := StrArena();
	defer delete strings;
	wordCounts := Map<string, uint32, HashWord, AreStringsEqual>();
	defer delete wordCounts;
	wordCounts.ResizeTo(count * 2);

	letters := [8]byte;
	for (i .. count)
	{
		word := random.Word(fixed letters);
		wordCount := wordCounts[word];
		if (wordCount) wordCount~ += 1;
		else wordCounts.Insert(strings.Copy(word), 1);
	}

	hash := uint32(0);
	for (entry in wordCounts)
	{
		wordCount := entry.value~;
		hash += HashString(entry.key~) * wordCount * wordCount;
	}
	return hash ^ (wordCounts.count as uint32);
}

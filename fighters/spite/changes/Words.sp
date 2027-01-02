package Jobs

import Math
import StrArena

MostCommonCount := 10;

state WordCount
{
	word: string,
	count: uint32
}

int HashWord(word: string) => HashString(word) as int;

bool IsWordCountBefore(left: *WordCount, right: *WordCount)
{
	if (left.count != right.count) return left.count > right.count;

	for (i .. Math.UMin(left.word.count, right.word.count))
	{
		leftChar := left.word[i]~;
		rightChar := right.word[i]~;
		if (leftChar != rightChar) return leftChar < rightChar;
	}
	return left.word.count < right.word.count;
}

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

	sorted := Allocator<WordCount>().Alloc(wordCounts.count);
	defer sorted.Dealloc(wordCounts.count);
	index := 0;
	for (entry in wordCounts)
	{
		sorted[index].word = entry.key~;
		sorted[index].count = entry.value~;
		index += 1;
	}
	MergeSort<WordCount>(sorted[0], wordCounts.count, IsWordCountBefore);

	hash := uint32(0);
	for (i .. Math.UMin(wordCounts.count, MostCommonCount))
	{
		hash = HashCombine(hash, HashString(sorted[i].word) + sorted[i].count);
	}
	return hash;
}

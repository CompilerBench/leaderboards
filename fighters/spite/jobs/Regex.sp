package Jobs

extern
{
	#link linux "libpcre2-8.so.0";
	#link windows "libpcre2-8-0";

	*void pcre2_compile_8(pattern: *byte, length: uint, options: uint32, errorCode: *int32, errorOffset: *uint, context: *void);
	int32 pcre2_jit_compile_8(code: *void, options: uint32);
	*void pcre2_match_data_create_from_pattern_8(code: *void, context: *void);
	int32 pcre2_match_8(code: *void, subject: *byte, length: uint, startOffset: uint, options: uint32, matchData: *void, context: *void);
	*uint pcre2_get_ovector_pointer_8(matchData: *void);
	void pcre2_match_data_free_8(matchData: *void);
	void pcre2_code_free_8(code: *void);
}

PCRE2_JIT_COMPLETE := uint32(1);

emailPattern := "[a-z]+[0-9]+@[a-z]+[.](?:com|org|net)";
emailDomains := ["com", "org", "net"];

enum EmailKind: uint32
{
	Valid,
	MissingNumber,
	InvalidDomain,
	WordOnly
}

AppendEmail(text: StringBuilder, random: Random)
{
	kind := (random.Next() >> 30) as EmailKind;
	text.AppendWord(random);
	if (kind == EmailKind.Valid || kind == EmailKind.InvalidDomain)
	{
		text.AppendUInt((random.Next() >> 20) & 255);
	}
	if (kind == EmailKind.WordOnly) return;

	text.AppendByte('@');
	text.AppendWord(random);
	text.AppendByte('.');
	if (kind == EmailKind.InvalidDomain) text.Append("xyz");
	else text.Append(emailDomains[random.Next() % 3]);
}

uint32 HashEmailOffsets(text: string)
{
	errorCode := int32(0);
	errorOffset := uint(0);
	code := pcre2_compile_8(emailPattern[0], emailPattern.count, 0, errorCode@, errorOffset@, null);
	assert code, "Unable to compile email pattern";
	defer pcre2_code_free_8(code);
	pcre2_jit_compile_8(code, PCRE2_JIT_COMPLETE);

	matchData := pcre2_match_data_create_from_pattern_8(code, null);
	defer pcre2_match_data_free_8(matchData);
	offsets := pcre2_get_ovector_pointer_8(matchData);

	hash := uint32(0);
	end := uint(0);
	while (pcre2_match_8(code, text[0], text.count, end, 0, matchData, null) > 0)
	{
		end = offsets[1]~;
		hash = HashCombine(hash, end as uint32);
	}
	return hash;
}

uint32 Regex(seed: uint32, count: uint32)
{
	random := Random:{seed};
	text := StringBuilder();
	defer delete text;
	for (i .. count)
	{
		if (i) text.AppendByte(' ');
		AppendEmail(text, random);
	}

	return HashEmailOffsets(text.AsString());
}

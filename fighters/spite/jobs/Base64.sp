package Jobs

base64Chars := "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
InvalidBase64Value := uint32(64);

EncodeBase64(encoded: StringBuilder, data: string)
{
	index: uint = 0;
	while (index < data.count)
	{
		group := uint32(0);
		for (i .. 3)
		{
			group = group << 8;
			if (index + i < data.count) group = group | ((data[index + i]~ as ubyte) as uint32);
		}

		for (i .. 4)
		{
			if (index + i > data.count) encoded.AppendByte('=');
			else encoded.AppendByte(base64Chars[(group >> (18 - i * 6)) & 63]~);
		}
		index += 3;
	}
}

DecodeBase64(decoded: StringBuilder, encoded: string)
{
	values := [256]uint32;
	for (i .. 256) values[i] = InvalidBase64Value;
	for (i .. base64Chars.count) values[base64Chars[i]~] = i;

	buffer := uint32(0);
	bitCount := uint32(0);
	for (i .. encoded.count)
	{
		value := values[encoded[i]~ as ubyte];
		if (value == InvalidBase64Value) break;

		buffer = (buffer << 6) | value;
		bitCount += 6;
		if (bitCount >= 8)
		{
			bitCount -= 8;
			decoded.AppendByte((buffer >> bitCount) as byte);
		}
	}
}

uint32 Base64(seed: uint32, count: uint32)
{
	random := Random:{seed};
	data := StringBuilder();
	defer delete data;
	encoded := StringBuilder();
	defer delete encoded;
	decoded := StringBuilder();
	defer delete decoded;

	for (i .. count) data.AppendByte((random.Next() >> 24) as byte);
	EncodeBase64(encoded, data.AsString());
	DecodeBase64(decoded, encoded.AsString());

	if (decoded.AsString() != data.AsString()) return 0;
	return HashString(encoded.AsString());
}

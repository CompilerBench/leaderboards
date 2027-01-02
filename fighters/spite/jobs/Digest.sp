package Jobs

extern
{
	#link linux "libcrypto.so.3";
	#link windows "libcrypto-3-x64";

	*byte SHA256(data: *byte, count: uint, digest: *byte);
}

DigestSize := 32;

uint32 Digest(seed: uint32, count: uint32, rounds: uint32)
{
	random := Random:{seed};
	data := Allocator<byte>().Alloc(count);
	defer data.Dealloc(count);
	for (i .. count) data[i]~ = (random.Next() >> 24) as byte;

	digest := [32]byte;
	SHA256(data[0], count, fixed digest);
	for (i .. rounds) SHA256(fixed digest, DigestSize, fixed digest);

	result := uint32(0);
	for (i .. 4) result = (result << 8) | ((digest[i] as ubyte) as uint32);

	return result;
}

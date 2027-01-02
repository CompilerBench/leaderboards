package Jobs

state mpz_t
{
	alloc: int32,
	size: int32,
	limbs: *uint
}

extern
{
	#link linux "libgmp.so.10";
	#link windows "libgmp-10";

	void "__gmpz_init"(value: *mpz_t) as mpz_init;
	void "__gmpz_clear"(value: *mpz_t) as mpz_clear;
	void "__gmpz_set_ui"(value: *mpz_t, to: uint) as mpz_set_ui;
	void "__gmpz_add_ui"(result: *mpz_t, left: *mpz_t, right: uint) as mpz_add_ui;
	void "__gmpz_mul_ui"(result: *mpz_t, left: *mpz_t, right: uint) as mpz_mul_ui;
	void "__gmpz_mul"(result: *mpz_t, left: *mpz_t, right: *mpz_t) as mpz_mul;
	uint "__gmpz_sizeinbase"(value: *mpz_t, base: int32) as mpz_sizeinbase;
	*byte "__gmpz_get_str"(str: *byte, base: int32, value: *mpz_t) as mpz_get_str;
}

SetRandomProduct(value: *mpz_t, random: Random, count: uint32)
{
	mpz_set_ui(value, 1);
	for (i .. count) mpz_mul_ui(value, value, random.Next() | 1);
}

uint32 HashDecimal(value: *mpz_t)
{
	capacity := mpz_sizeinbase(value, 10) + 2;
	buffer := Allocator<byte>().Alloc(capacity);
	defer buffer.Dealloc(capacity);

	return HashString(string(mpz_get_str(buffer[0], 10, value)));
}

uint32 Bigint(seed: uint32, count: uint32, rounds: uint32)
{
	random := Random:{seed};
	left := mpz_t();
	mpz_init(left@);
	defer mpz_clear(left@);
	right := mpz_t();
	mpz_init(right@);
	defer mpz_clear(right@);

	hash := uint32(0);
	for (i .. rounds)
	{
		SetRandomProduct(left@, random, count);
		SetRandomProduct(right@, random, count);
		mpz_add_ui(right@, right@, 1);
		mpz_mul(left@, left@, right@);
		hash = HashCombine(hash, HashDecimal(left@));
	}
	return hash;
}

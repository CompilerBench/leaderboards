package Jobs

ShapeCount := 1024;

enum ShapeKind: uint32
{
	Adder,
	Scaler,
	Turner,
	Counter,
	Mixer
}

state Shape
{
	value: uint32,
	hit: ::uint32(*Shape, uint32)
}

uint32 HitAdder(shape: *Shape, x: uint32)
{
	shape.value += x;
	return shape.value >> 3;
}

uint32 HitScaler(shape: *Shape, x: uint32)
{
	shape.value = (shape.value ^ x) * 31;
	return shape.value >> 5;
}

uint32 HitTurner(shape: *Shape, x: uint32)
{
	shape.value = ((shape.value << 5) | (shape.value >> 27)) + x;
	return shape.value;
}

uint32 HitCounter(shape: *Shape, x: uint32)
{
	shape.value += 1;
	return shape.value * x;
}

uint32 HitMixer(shape: *Shape, x: uint32)
{
	shape.value = (shape.value + x) ^ (shape.value >> 7);
	return shape.value >> 1;
}

::uint32(*Shape, uint32) GetShapeHit(kind: ShapeKind)
{
	switch (kind)
	{
		case (ShapeKind.Adder) return HitAdder;
		case (ShapeKind.Scaler) return HitScaler;
		case (ShapeKind.Turner) return HitTurner;
		case (ShapeKind.Mixer) return HitMixer;
	}

	return HitCounter;
}

uint32 Shapes(seed: uint32, steps: uint32)
{
	allocator := Allocator<Shape>().Alloc(ShapeCount);
	defer allocator.Dealloc(ShapeCount);
	shapes := allocator[0];

	x := seed;
	for (i .. ShapeCount)
	{
		x = NextRandom(x);
		shapes[i].value = x;
		shapes[i].hit = GetShapeHit((x % 5) as ShapeKind);
	}

	for (i .. steps)
	{
		shape := shapes[(x >> 12) & (ShapeCount - 1)];
		x = NextRandom(x) ^ shape.hit(shape, x);
	}

	for (i .. ShapeCount)
	{
		shape := shapes[i];
		x = x * 33 + shape.hit(shape, 1);
	}
	return x;
}

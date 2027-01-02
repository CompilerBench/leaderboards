package Jobs

import Math

BodyCount := 5;
TimeStep: float = 0.01;
SolarMass: float = 4.0 * 3.141592653589793 * 3.141592653589793;

state Body
{
	x: float,
	y: float,
	z: float,
	velocityX: float,
	velocityY: float,
	velocityZ: float,
	mass: float
}

Body::Attract(other: *Body)
{
	x := this.x - other.x;
	y := this.y - other.y;
	z := this.z - other.z;
	distanceSquared := x * x + y * y + z * z;
	magnitude := TimeStep / (distanceSquared * Math.Sqrt(distanceSquared));

	otherMagnitude := other.mass * magnitude;
	this.velocityX -= x * otherMagnitude;
	this.velocityY -= y * otherMagnitude;
	this.velocityZ -= z * otherMagnitude;

	thisMagnitude := this.mass * magnitude;
	other.velocityX += x * thisMagnitude;
	other.velocityY += y * thisMagnitude;
	other.velocityZ += z * thisMagnitude;
}

Body::Move()
{
	this.x += this.velocityX * TimeStep;
	this.y += this.velocityY * TimeStep;
	this.z += this.velocityZ * TimeStep;
}

float Body::KineticEnergy()
{
	speedSquared := this.velocityX * this.velocityX +
					this.velocityY * this.velocityY +
					this.velocityZ * this.velocityZ;
	return this.mass * speedSquared / 2.0;
}

float Body::PotentialEnergy(other: *Body)
{
	x := this.x - other.x;
	y := this.y - other.y;
	z := this.z - other.z;
	return this.mass * other.mass / Math.Sqrt(x * x + y * y + z * z);
}

CreateBodies(bodies: *Body, random: Random)
{
	bodies[0].mass = SolarMass;
	for (i := 1 .. BodyCount)
	{
		body := bodies[i];
		distance := (3 * i) as float + (random.Next() >> 24) as float / 256.0;
		body.x = distance;
		body.z = distance / 16.0;
		body.velocityY = Math.Sqrt(SolarMass / distance);
		body.mass = SolarMass / ((1000 * i) as float);
	}
}

float TotalEnergy(bodies: *Body)
{
	energy := 0.0;
	for (i .. BodyCount) energy += bodies[i].KineticEnergy();
	for (i .. BodyCount)
	{
		for (j := i + 1 .. BodyCount) energy -= bodies[i].PotentialEnergy(bodies[j]);
	}
	return energy;
}

uint32 NBody(seed: uint32, steps: uint32)
{
	random := Random:{seed};
	allocator := ZeroedAllocator<Body>().Alloc(BodyCount);
	defer allocator.Dealloc(BodyCount);
	bodies := allocator[0];
	CreateBodies(bodies, random);

	for (step .. steps)
	{
		for (i .. BodyCount)
		{
			for (j := i + 1 .. BodyCount) bodies[i].Attract(bodies[j]);
		}
		for (i .. BodyCount) bodies[i].Move();
	}

	return (Math.FAbs(TotalEnergy(bodies)) * 10000000.0 + 0.5) as int as uint32;
}

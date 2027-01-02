import math;
import vec;
import .kit;

struct Body { at: double3, speed: double3, mass: f64 }

fn run(_: Job.nbody, dice: Dice&) -> u32 {
    let sun = 4 * PI * PI;
    var bodies = [Body { double3_0, double3_0, sun }; 5];
    for i in 1..5 {
        let far = 3 * i + (dice.roll() >> 24) / 256.0;
        bodies[i] = Body { double3 { far, 0, far / 16 }, double3 { 0, sqrt(sun / far), 0 }, sun / (1000 * i) };
    }
    for _ in dice.n {
        for &a, i in bodies {
            for &b in bodies[i + 1..] {
                let gap = a.at - b.at;
                let near = length_sq(gap);
                let pull = 0.01 / (near * sqrt(near));
                a.speed -= gap * (b.mass * pull);
                b.speed += gap * (a.mass * pull);
            }
        }
        for &b in bodies { b.at += b.speed * 0.01; }
    }
    var energy = 0.0;
    for a, i in bodies {
        energy += a.mass * length_sq(a.speed) / 2;
        for b in bodies[i + 1..] { energy -= a.mass * b.mass / distance(a.at, b.at); }
    }
    (abs(energy) * 1e7 + 0.5) as! u32
}

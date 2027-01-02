#include <math.h>
#include "kit.h"

typedef struct { double x, y, z, m, vx, vy, vz; } Body;

num nbody(num d, num steps, num u) {
    (void)u;
    const double sun = 39.47841760435743;
    Body b[5] = {{.m = sun}};
    for (int i = 1; i < 5; i++) {
        double far = 3 * i + (roll(&d) >> 24) / 256.0;
        b[i] = (Body){.x = far, .z = far / 16.0, .m = sun / (1000 * i), .vy = sqrt(sun / far)};
    }
    while (steps--)
        for (int i = 0; i < 5; i++) {
            Body *a = b + i;
            double vx = a->vx, vy = a->vy, vz = a->vz;
            for (int j = i + 1; j < 5; j++) {
                Body *c = b + j;
                double dx = a->x - c->x, dy = a->y - c->y, dz = a->z - c->z, d2 = dx * dx + dy * dy + dz * dz;
                double pull = -0.01 / (d2 * sqrt(d2)), p = c->m * pull, q = -a->m * pull;
                vx += dx * p, vy += dy * p, vz += dz * p;
                c->vx += dx * q, c->vy += dy * q, c->vz += dz * q;
            }
            a->vx = vx, a->vy = vy, a->vz = vz, a->x += vx * 0.01, a->y += vy * 0.01, a->z += vz * 0.01;
        }
    double e = 0;
    for (int i = 0; i < 5; i++) {
        Body *a = b + i;
        e += a->m * (a->vx * a->vx + a->vy * a->vy + a->vz * a->vz) * 0.5;
        for (int j = i + 1; j < 5; j++) {
            Body *c = b + j;
            double dx = a->x - c->x, dy = a->y - c->y, dz = a->z - c->z;
            e -= a->m * c->m / sqrt(dx * dx + dy * dy + dz * dz);
        }
    }
    return (num)(fabs(e) * 1e7 + 0.5);
}

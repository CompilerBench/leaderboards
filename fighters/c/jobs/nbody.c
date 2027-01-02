#include <math.h>
#include "kit.h"

typedef struct { double x, y, z, m, vx, vy, vz; } Body;

num nbody(num d, num steps, num) {
    const double sun = 39.47841760435743;
    Body b[5] = {{.m = sun}};
    for (int i = 1; i < 5; i++) {
        double r = 3 * i + (roll(&d) >> 24) / 256.0;
        b[i] = (Body){.x = r, .z = r / 16.0, .m = sun / (1000 * i), .vy = sqrt(sun / r)};
    }
    while (steps--)
        for (int i = 0; i < 5; i++) {
            Body *a = b + i;
            double vx = a->vx, vy = a->vy, vz = a->vz;
            for (int j = i + 1; j < 5; j++) {
                Body *c = b + j;
                double dx = a->x - c->x, dy = a->y - c->y, dz = a->z - c->z;
                double r2 = fma(dx, dx, fma(dy, dy, dz * dz));
                double pull = -0.01 / (r2 * sqrt(r2)), p = c->m * pull, q = -a->m * pull;
                vx = fma(dx, p, vx), vy = fma(dy, p, vy), vz = fma(dz, p, vz);
                c->vx = fma(dx, q, c->vx), c->vy = fma(dy, q, c->vy), c->vz = fma(dz, q, c->vz);
            }
            a->vx = vx, a->vy = vy, a->vz = vz;
            a->x = fma(vx, 0.01, a->x), a->y = fma(vy, 0.01, a->y), a->z = fma(vz, 0.01, a->z);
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

#include "diamond.h"
#include "sokol_gfx.h"

#include <stdint.h>

#define VECMATH_GENERICS
#include "vecmath.h"

#define NUM_VERTICES 10

void gen_diamond(diamond_t* d) {
    static float v[NUM_VERTICES*3];
    static uint16_t i[NUM_VERTICES*2];

    float angle_beg = 0.0;
    float angle_end = 360.0;
    float angle_step = (angle_end-angle_beg)/NUM_VERTICES;

    int idx = 0;
    for (float a = angle_beg; a < angle_end; a += angle_step) {
        v[idx*3]   = cos(vm_radians(a));
        v[idx*3+1] = sin(vm_radians(a));
        v[idx*3+2] = 0.0;

        ++idx;
    }

    idx = 0;
    for (idx = 0; idx < NUM_VERTICES; ++idx) {
        i[2*idx] = idx;
        i[2*idx+1] = idx+1;
    }
    i[NUM_VERTICES*2-1] = 0;

    d->vertices = v;
    d->vertices_num = NUM_VERTICES;
    d->vertices_size = sizeof(float) * NUM_VERTICES * 3;
    d->indices = i;
    d->indices_num = NUM_VERTICES * 2;
    d->indices_size = sizeof(uint16_t) * NUM_VERTICES * 2;
}

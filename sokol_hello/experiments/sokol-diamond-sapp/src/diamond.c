#include "diamond.h"
#include "sokol_gfx.h"

#include <stdint.h>

#define VECMATH_GENERICS
#include "vecmath.h"

#define NUM_RING_VERTICES 10
#define NUM_VERTICES 2*NUM_RING_VERTICES 
#define NUM_LINES 2*NUM_RING_VERTICES
//                  inner ring joints    intra ring joints
#define NUM_INDICES 2*NUM_LINES        + 2*NUM_LINES

void gen_diamond(diamond_t* d) {
    static float v[NUM_VERTICES*3];
    static uint16_t i[NUM_INDICES];

    float angle_beg = 0.0;
    float angle_end = 360.0;
    float angle_step = (angle_end-angle_beg)/NUM_RING_VERTICES;

    // Center ring
    int upper_ring_base = 1*NUM_RING_VERTICES*3;
    int lower_ring_base = 2*NUM_RING_VERTICES*3;
    for (int idx = 0; idx < NUM_RING_VERTICES; ++idx) {
        float a = idx*angle_step;
        // Center ring
        v[idx*3]   = cos(vm_radians(a));
        v[idx*3+1] = sin(vm_radians(a));
        v[idx*3+2] = 0.0;

        // Upper ring
        a = angle_step/2.0 + idx*angle_step;
        v[upper_ring_base+idx*3]   = 0.5*cos(vm_radians(a));
        v[upper_ring_base+idx*3+1] = 0.5*sin(vm_radians(a));
        v[upper_ring_base+idx*3+2] = 0.3;
    }

    int idx = 0;
    upper_ring_base = 2*NUM_RING_VERTICES;
    for (idx = 0; idx < NUM_RING_VERTICES; ++idx) {
        // Center ring joints
        i[2*idx] = idx;
        i[2*idx+1] = idx+1;

        // Middle ring joints
        i[upper_ring_base+2*idx] = NUM_RING_VERTICES+idx;
        i[upper_ring_base+2*idx+1] = NUM_RING_VERTICES+idx+1;

        // Intra ring joints

    }
    i[NUM_RING_VERTICES*2-1] = 0;
    i[2*NUM_RING_VERTICES*2-1] = NUM_RING_VERTICES*2;

//    int intra_ring_joints_base = upper_ring_base + 2*NUM_RING_VERTICES;
//    for (idx = 0; idx < NUM_RING_VERTICES; ++idx) {
//        i[upper_ring_base+2*idx]   = 0;
//        i[upper_ring_base+2*idx+1] = NUM_RING_VERTICES;
//    }

    d->vertices = v;
    d->vertices_num = NUM_VERTICES;
    d->vertices_size = sizeof(float) * NUM_VERTICES * 3;
    d->indices = i;
    d->indices_num = NUM_INDICES;
    d->indices_size = sizeof(uint16_t) * NUM_INDICES;
}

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
    static float v[1000];     // TODO: compute size?
    static uint16_t i[1000];  // TODO: compute size?
    size_t k;
    size_t j = 0;

    float angle_beg = 0.0;
    float angle_end = 360.0;
    float angle_step = (angle_end-angle_beg)/NUM_RING_VERTICES;

    const int lower_tip_idx = 0;
    const int upper_tip_idx = 3;
    const int ring1_idx = upper_tip_idx + 3;
    const int ring2_idx = ring1_idx + 3*NUM_RING_VERTICES;
    const int ring3_idx = ring2_idx + 3*NUM_RING_VERTICES;

    k = lower_tip_idx;
    v[k++] = 0.0; v[k++] = 0.0; v[k++] = -0.7;
    k = upper_tip_idx;
    v[k++] = 0.0; v[k++] = 0.0; v[k++] = 0.7;
    i[j++] = 0; i[j++] = 1;

    float ring_r[] = {0.3, 0.6, 0.3};
    float ring_z[] = {-0.3, 0.0, 0.3};
    const size_t RS = sizeof(ring_r) / sizeof(ring_r[0]);

    {
    float r = ring_r[0]; float z = ring_z[0]; size_t tip_idx = 0;
    size_t first = k/3;
    for (int a = 0; a < NUM_RING_VERTICES; ++a) {
        size_t i_idx = k/3;

        v[k++] = r*cos(vm_radians(a*angle_step));
        v[k++] = r*sin(vm_radians(a*angle_step));
        v[k++] = z;

        i[j++] = tip_idx; i[j++] = i_idx;
        i[j++] = i_idx; i[j++] = i_idx+1;
    }
    }

    {
    float r = ring_r[1]; float z = ring_z[1]; size_t tip_idx = 0;
    size_t first = k/3;
    for (int a = 0; a < NUM_RING_VERTICES; ++a) {
        size_t i_idx = k/3;

        v[k++] = r*cos(vm_radians(a*angle_step));
        v[k++] = r*sin(vm_radians(a*angle_step));
        v[k++] = z;

        i[j++] = tip_idx; i[j++] = i_idx;
        i[j++] = i_idx; i[j++] = i_idx+1;
    }
    }

    {
    float r = ring_r[2]; float z = ring_z[2]; size_t tip_idx = 1;
    size_t first = k/3;
    for (int a = 0; a < NUM_RING_VERTICES; ++a) {
        size_t i_idx = k/3;

        v[k++] = r*cos(vm_radians(a*angle_step));
        v[k++] = r*sin(vm_radians(a*angle_step));
        v[k++] = z;

        i[j++] = tip_idx; i[j++] = i_idx;
        i[j++] = i_idx; i[j++] = i_idx+1;
    }
    }

    const size_t num_vertices = (k-1)/3;
    const size_t num_indices = (j-1);


    d->vertices = v;
    d->vertices_num = num_vertices;
    d->vertices_size = sizeof(float) * num_vertices * 3;
    d->indices = i;
    d->indices_num = num_indices;
    d->indices_size = sizeof(uint16_t) * num_indices;
}

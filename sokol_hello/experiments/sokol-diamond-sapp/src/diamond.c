#include "diamond.h"

#define VECMATH_GENERICS
#include "vecmath.h"

#define NUM_VERTICES 10
#define NUM_INDICES (NUM_VERTICES/2)
#define NUM_POLYGONS (NUM_INDICES/2)

void gen_diamond(diamond* d) {

    static float v[NUM_VERTICES*3];
    static unsigned int i[NUM_INDICES];

    for (int a = 0; a < NUM_VERTICES; a++) {
       v[a*3]   = vm_cos((float)a); 
       v[a*3+1] = vm_sin((float)a);
       v[a*3+2] = 0.0f;

       i[a*2] = a;
       i[a*2+1] = a+1;
    }
    i[NUM_INDICES-1] = 0;

    d->num_vertices = NUM_VERTICES;
    d->num_indices = NUM_INDICES;
    d->num_polygons = NUM_POLYGONS; 
    d->vertices = v;
    d->indices = i;
}

#include <stddef.h>
#include <stdint.h>

typedef struct diamond_s {
    float *vertices;
    size_t vertices_num;
    size_t vertices_size;
    uint16_t *indices;
    size_t indices_num;
    size_t indices_size;
} diamond_t;

void gen_diamond(diamond_t* d);

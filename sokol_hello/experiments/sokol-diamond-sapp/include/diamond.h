typedef struct diamond_s {
    unsigned int num_vertices;
    unsigned int v_size;
    unsigned int num_indices;
    unsigned int i_size;
    unsigned int num_polygons;
    float *vertices;
    unsigned int *indices;
} diamond_t;

void gen_diamond(diamond_t* d);

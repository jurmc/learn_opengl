uniform vec2    u_resolution;

#define PI 3.1415929535
#define EDGE 0.005
#define PATTERN_SPACE 2.0

float line(float pos, float size, float x) {
    float v  = 1.0 - smoothstep(pos-(size-EDGE)/2.0, pos-(size+EDGE)/2.0, x);
    v       *= 1.0 - smoothstep(pos+(size-EDGE)/2.0, pos+(size+EDGE)/2.0, x);

    return v;
}

float box(vec2 pos, vec2 size, vec2 uv) {
    float b = line(pos.x, size.x, uv.x);
    b *= line(pos.y, size.y, uv.y);

    return b;
}

float stripes(vec2 center, float thickness, vec2 repetitions, vec2 uv) {
    uv *= repetitions;
    uv = fract(uv);
    float b = box(center, vec2(PATTERN_SPACE, thickness*repetitions.y), uv);
    b += box(center, vec2(thickness*repetitions.x, PATTERN_SPACE), uv);
    return b;
}

float deg2rad(float a) {
    return a * PI / 180.0;
}

vec2 rotate(float a, vec2 uv) {
    return mat2(cos(a), -sin(a), sin(a), cos(a)) * uv;
}

void main(void) {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    uv.x *= u_resolution.x / u_resolution.y;

    uv = rotate(deg2rad(25.0), uv);
    uv += vec2(0.0, 0.6);
    uv /= 1.4;

    vec3 red = vec3(0.6, 0.1, 0.2);
    vec3 white = vec3(0.9, 0.9, 0.9);
    vec3 light_grey = vec3(0.6, 0.6, 0.6);
    vec3 dark_grey = vec3(0.35, 0.35, 0.35);
    vec3 black = vec3(0.0, 0.0, 0.0);
    vec3 green = vec3(0.1, 0.9, 0.2);

    vec2 pos = vec2(0.5, 0.5);
    vec2 size = vec2(0.8, 0.015);

    // Red
    float r = stripes(vec2(0.2, 0.5), 0.02, vec2(2.0, 1.0), uv);
    float r_mask = step(0.5, 1.0-r);

    // Light greay
    float lg1, lg_mask1;
    for (int i = 0; i < 3; i++)  {
        vec2 center = vec2(0.4+float(i)*0.18, 0.60+float(i)*0.18/2.0);
        lg1 += stripes(center, 0.04, vec2(2.0, 1.0), uv);
    }
    lg_mask1 = step(0.5, 1.0-lg1);

    // Black
    float b;
    for (int i = 0; i < 3; i++) {
        //vec2 center = vec2(0.4+float(i)*0.18, 0.60+float(i)*0.18/2.0);
        vec2 center = vec2(0.49+(float(i)*0.18), 0.6445+(float(i)*0.18/2.0));
        b += stripes(center, 0.049, vec2(2.0, 1.0), uv);
    }

    vec3 base = dark_grey;
    vec3 color = base * r_mask * lg_mask1;
    color += red * r; 
    color += light_grey * lg1;
    color -= 0.2* (white * b);

    gl_FragColor = vec4(color, 1.0);
}

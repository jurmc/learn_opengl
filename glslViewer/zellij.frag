uniform vec2    u_resolution;
uniform float   u_time;

#define PI 3.1415926535
#define THICKNESS 0.009

float rect(vec2 uv, vec2 center, vec2 s) {
    float val = 0.0;
    float p = 0.004;
    val  = smoothstep(center.y-s.y/2.0-p, center.y-s.y/2.0+p, uv.y);
    val *= smoothstep(center.y+s.y/2.0+p, center.y+s.y/2.0-p, uv.y);

    val *= smoothstep(center.x-s.x/2.0-p, center.x-s.x/2.0+p, uv.x);
    val *= smoothstep(center.x+s.x/2.0+p, center.x+s.x/2.0-p, uv.x);

    return val;
}

float square(vec2 uv, vec2 c, float s) {
    float val = 0.0;

    val =  rect(uv, c + vec2(0.0, s/2.0), vec2(s, THICKNESS));
    val += rect(uv, c + vec2(0.0, -s/2.0), vec2(s, THICKNESS));
    val += rect(uv, c + vec2(s/2.0, 0.0), vec2(THICKNESS, s));
    val += rect(uv, c + vec2(-s/2.0, 0.0), vec2(THICKNESS, s));

    return val;
}

vec2 rotate(vec2 uv, float a) {
    uv -= 0.5;
    uv = mat2(cos(a), -sin(a), sin(a), cos(a)) * uv;
    return uv += 0.5;
}

void main(void) {
    vec2 uv = gl_FragCoord.xy / u_resolution;     
    uv.x *= u_resolution.x / u_resolution.y;

    uv *= 5.0;
    uv = fract(uv);

    // Lines
    float width = 1.0;
    vec2 center = vec2(0.5, 0.5);
    float lines = rect(uv, center, vec2(width, THICKNESS));
    lines += rect(uv, center, vec2(THICKNESS, width));

    // Squares
    float square_size = 0.2;
    float square = square(rotate(uv, PI/4.0), center, square_size);
    float square_mask = rect(rotate(uv, PI/4.0), center, vec2(square_size, square_size));

    float color = lines - square_mask + square;

    gl_FragColor = vec4(vec3(color), 1.0);
}

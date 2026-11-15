#version 330 core

uniform vec2    u_resolution;
uniform vec2    u_mouse;
uniform float   u_time;

#define ROWS 3
#define COLS 3

float circle(vec2 uv, float r) {
    uv -= 0.5;
    return smoothstep(r+0.01, r, length(uv));
}

float square(vec2 uv, vec2 s) {
    uv -= 0.5;
    float v =  smoothstep(-s.x/2.0, -s.x/2.0+0.01, uv.x) * smoothstep(s.x/2.0+0.01, s.x/2.0, uv.x);
    v *= smoothstep(-s.y/2.0, -s.y/2.0+0.01, uv.y) * smoothstep(s.y/2.0+0.01, s.y/2.0, uv.y);
    return v;
    //return 0.9;
}

void main(void) {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    uv.x *= u_resolution.x / u_resolution.y;

    uv *= vec2(float(ROWS), float(COLS));

    float col = floor(uv.x);
    float row = floor(uv.y);
    int odd = int(col+row) % 2;

    uv = fract(uv);
    float r = 0.2 + 0.15 * sin(u_time);

    vec3 color = vec3(0.0);
    if (odd == 0) { 
        color = vec3(circle(uv, r));
    } else {
        color = vec3(square(uv, vec2(0.4, 0.5)));
    }
    
    gl_FragColor = vec4(color, 1.0);
}

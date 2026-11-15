uniform vec2    u_resolution;
uniform vec2    u_mouse;
uniform float   u_time;

#define PI 3.1415926535

vec2 tile(vec2 uv, float zoom) {
    return fract(uv * zoom);
}

vec2 rotate(vec2 uv, float a) {
    uv -= 0.5;
    mat2 r = mat2(cos(a), -sin(a), sin(a), cos(a));
    uv = r * uv;
    uv += 0.5;

    return uv;
}

float circle(vec2 uv, float r) {
    uv -= 0.5;
    float l = length(uv);
    return smoothstep(r, r+0.01, l);
}

float box(vec2 uv, vec2 sz) {
    uv -= 0.5;
    sz /= 2.0;

    vec2 v = smoothstep(-sz, -sz+0.01, uv) * smoothstep(sz+0.01, sz, uv);
    return v.x * v.y;
}

float diagonal(vec2 uv) {
    uv -= 0.5;
    uv = abs(uv);
    return smoothstep(-0.02, 0.0, uv.x-uv.y) * smoothstep(0.02, 0.0, uv.x-uv.y);
}

void main(void) {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    uv.x *= u_resolution.x / u_resolution.y;
    vec2 orig_uv = uv;

    uv = rotate(uv, 0.2*sin(u_time));

    float zoom = 4.0+2.0*sin(0.5*u_time);
    zoom *= pow(length((1.0-orig_uv*2.0)), 1.2);

    uv = tile(uv, zoom);

    uv = rotate(uv, sin(u_time));
   
    float c = circle(uv, 0.4);
    float b = box(uv, vec2(0.5 + 0.2*sin(u_time)));
    float d = diagonal(uv);

    vec3 color = vec3(b+d);
    
    gl_FragColor = vec4(color, 1.0);
}

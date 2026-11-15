uniform vec2    u_resolution;
uniform float   u_time;

void main(void) {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    uv.x *= u_resolution.x / u_resolution.y;

    uv.x *= 4.0;

    float f = mod(uv.y, 2.0);
    float v = smoothstep(f, f+0.01, fract(uv.x)) - smoothstep(f+0.01, f, fract(uv.x));

    vec3 color = vec3(v);

    gl_FragColor = vec4(color, 1.0);
}

uniform vec2    u_resolution;
uniform vec2    u_mouse;
uniform float   u_time;

mat3 yuv2rgb = mat3(1.0, 0.0, 1.13983,
                    1.0, -0.39465, -0.58060,
                    1.0, 2.03211, 0.0);

void main(void) {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    uv.x *= u_resolution.x/u_resolution.y;

    uv -= 0.5;
    uv *= 2.0;

    uv.x += 0.3 * cos(0.2 * u_time);
    uv.y += 0.3 * sin(0.3 * u_time);

    float y_lum = 0.5 + 0.4 * sin(u_time);

    vec3 color = vec3(yuv2rgb * vec3(y_lum, uv.x, uv.y)); 

    gl_FragColor = vec4(color, 1.0);
}

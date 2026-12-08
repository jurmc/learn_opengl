//------------------------------------------------------------------------------
#pragma sokol @ctype mat4 mat44_t

#pragma sokol @vs vs
in vec4 pos;
in vec4 color0;
in vec2 texcoord0;

out vec4 color;
out vec2 uv;

void main() {
    gl_Position = pos;
    color = color0;
    uv = texcoord0 * 3.0;
}
#pragma sokol @end

#pragma sokol @fs fs

in vec4 color;
in vec2 uv;
out vec4 frag_color;

#define DIAMOND_COLOR vec3(0.95, 0.06, 0.87)

void main() {
    frag_color = vec4(DIAMOND_COLOR, 1.0);
}
#pragma sokol @end

#pragma sokol @program sokol_diamond vs fs

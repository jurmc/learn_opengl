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

void main() {
    frag_color = color;
}
#pragma sokol @end

#pragma sokol @program sokol_template vs fs

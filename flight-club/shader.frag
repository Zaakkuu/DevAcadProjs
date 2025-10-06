// #ifdef GL_ES
// precision mediump float;
// #endif

// uniform vec2 u_resolution;
// uniform vec2 u_mouse;
// uniform float u_time;

// vec2 random2(vec2 st){
//     st = vec2( dot(st,vec2(12222227.1,311.7)),
//               dot(st,vec2(269.5,183.3)) );
//     return -1.0 + 2.0*fract(cos(st)*43758.5453123);
// }

// // Gradient Noise by Inigo Quilez - iq/2013
// // https://www.shadertoy.com/view/XdXGW8
// float noise(vec2 st) {
//     vec2 i = floor(st);
//     vec2 f = fract(st);

//     vec2 u = f*f*(3.0-2.0*f);

//     return mix( mix( dot( random2(i + vec2(0.0,0.0) ), f - vec2(0.0,0.0) ),
//                      dot( random2(i + vec2(1.0,0.0) ), f - vec2(1.0,0.0) ), u.x),
//                 mix( dot( random2(i + vec2(0.0,1.0) ), f - vec2(0.0,1.0) ),
//                      dot( random2(i + vec2(1.0,1.0) ), f - vec2(1.0,1.0) ), u.x), u.y);
// }

// mat2 rotate2d(float _angle){
//     return mat2(sin(_angle),-sin(_angle),
//                 sin(_angle),cos(_angle));
// }

// float shape(vec2 st, float radius) {
// 	st = vec2(0.5)-st;
//     float r = length(st)*2.0;
//     float a = atan(st.y,st.x);
//     float m = abs(mod(a+u_time*3.14159,2.75*2.)-6.7)/3.6;
//     float f = radius;
//     m += noise(st+u_time*0.1)*.5;
//     // a *= 1.+abs(atan(u_time*0.2))*.1;
//     // a *= 1.+noise(st+u_time*0.1)*0.1;
//     f += sin(a*50.)*noise(st+u_time*.2)*.1;
//     f += (sin(a*20.)*.1*pow(m,2.));
//     return 1.-smoothstep(f,f+0.007,r);
// }

// float shapeBorder(vec2 st, float radius, float width) {
//     return shape(st,radius)-shape(st,radius-width);
// }

// void main() {
// 	vec2 st = gl_FragCoord.xy/u_resolution.xy;
// 	vec3 color = vec3(1.0) * shapeBorder(st,0.6,0.02);

// 	gl_FragColor = vec4( 1.-color, 1.0 );
// }

// gl_DepthRange = vec2(31 + xy*67)



precision mediump float;

uniform vec2 iResolution;
uniform float iTime;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

void main() {
    vec2 uv = gl_FragCoord.xy / iResolution.xy;
    vec2 p = (uv - 0.5) * vec2(iResolution.x / iResolution.y, 1.0) * 4.0;
    
    vec2 id = floor(p);
    vec2 gv = fract(p) - 0.5;
    
    float n = hash(id);
    float t = iTime * 0.5 + n * 6.28;
    float elevation = sin(t) * 0.5 + 0.5;
    
    float d = max(abs(gv.x), abs(gv.y)) - 0.3;
    float block = 1.0 - smoothstep(0.0, 0.02, d);
    
    vec3 hsvColor = vec3(n + iTime * 0.1, 0.8, elevation);
    vec3 rgbColor = hsv2rgb(hsvColor);
    
    vec3 finalColor = rgbColor * block * elevation;
    
    gl_FragColor = vec4(finalColor, 1.0);
}
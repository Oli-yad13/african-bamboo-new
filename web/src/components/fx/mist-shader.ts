/*
 * Highland mist: domain-warped fbm cloud that drifts along the valleys,
 * parts around the pointer and lifts and thins as the page scrolls.
 * Output is premultiplied alpha over the photograph.
 */

export const vert = /* glsl */ `#version 300 es
in vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

export const frag = /* glsl */ `#version 300 es
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_ptr;      // pointer, 0..1, y up
uniform float u_ptrAmt;  // how much the pointer is parting the mist
uniform float u_lift;    // scroll progress through the hero, 0..1
uniform float u_intro;   // 0 at load, 1 once settled
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = r * p * 2.03 + 11.7;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y) * 1.9;

  float t = u_time * 0.018;
  // Rising with scroll, drifting with the wind.
  p.y -= u_lift * 1.1;
  vec2 warp = vec2(fbm(p * 0.8 + vec2(t * 0.6, -t * 0.2)), fbm(p * 0.8 + vec2(-t * 0.3, t * 0.5) + 5.2));
  float n = fbm(p + warp * 1.35 + vec2(t, 0.0));

  // Mist pools in the valleys across the middle of the frame and veils the sky lightly.
  float valley = smoothstep(0.05, 0.42, uv.y) * (1.0 - smoothstep(0.78, 1.02, uv.y));
  float band = 0.3 + 0.7 * valley;
  float density = smoothstep(0.34, 0.8, n) * band;

  // A low, slow sheet that thickens the scene at load and burns off.
  float sheet = smoothstep(0.25, 0.75, fbm(p * 0.45 + vec2(t * 0.4, 0.0))) * (1.0 - u_intro) * 0.8;
  density = max(density, sheet);

  // The pointer parts the mist like a hand through cloud.
  vec2 d = (uv - u_ptr) * vec2(aspect, 1.0);
  float hole = smoothstep(0.06, 0.34, length(d) + (n - 0.5) * 0.12);
  density *= mix(1.0, hole, u_ptrAmt);

  // Lifted by scroll, and kept off the headline at the foot of the frame.
  density *= 1.0 - u_lift * 0.92;
  density *= mix(0.45, 1.0, smoothstep(0.0, 0.38, uv.y));

  // Lit from the low sun: warm at the top, cool in the shadowed valleys.
  vec3 cool = vec3(0.86, 0.9, 0.95);
  vec3 warm = vec3(1.0, 0.95, 0.88);
  vec3 col = mix(cool, warm, smoothstep(0.35, 1.0, uv.y) * 0.7 + n * 0.2);

  float a = clamp(density * 1.05, 0.0, 0.9);
  outColor = vec4(col * a, a);
}
`;

/*
 * Highland mist: banks of domain-warped fbm cloud lying along the valleys,
 * drifting with the wind, parting around the pointer, and clearing from the
 * bottom up as the page scrolls. Output is premultiplied alpha over the photo.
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
  // Stretched sideways: valley cloud lies in long banks, not puffs.
  vec2 p = vec2(uv.x * aspect * 1.15, uv.y * 3.4);

  float t = u_time * 0.035;
  // Rising with scroll, drifting with the wind.
  p.y -= u_lift * 2.2;
  vec2 warp = vec2(fbm(p * 0.7 + vec2(t * 0.5, 0.0)), fbm(p * 0.7 + vec2(-t * 0.2, 0.0) + 5.2));
  float n = fbm(p + vec2(warp.x * 1.1, warp.y * 0.35) + vec2(t, 0.0));

  // Banks of cloud across the lower ridges, a thinner veil over the slopes above.
  float valley = smoothstep(0.04, 0.26, uv.y) * (1.0 - smoothstep(0.5, 0.78, uv.y));
  float band = 0.22 + 0.78 * valley;
  float density = smoothstep(0.32, 0.72, n) * band;

  // A low sheet that fills the valleys at load and burns off.
  float sheet = smoothstep(0.2, 0.7, fbm(p * 0.35 + vec2(t * 0.4, 0.0))) * valley * (1.0 - u_intro) * 0.85;
  density = max(density, sheet);

  // The pointer parts the mist like a hand through cloud.
  vec2 d = (uv - u_ptr) * vec2(aspect, 1.0);
  float hole = smoothstep(0.05, 0.24, length(d) + (n - 0.5) * 0.1);
  density *= mix(1.0, hole, u_ptrAmt);

  // Scrolling clears it from the bottom up.
  density *= smoothstep(u_lift * 1.1 - 0.05, u_lift * 1.1 + 0.25, uv.y) * (1.0 - u_lift * 0.5);

  // Lit from the low sun: warm on the tops, cool in the shadowed valleys.
  vec3 cool = vec3(0.84, 0.88, 0.94);
  vec3 warm = vec3(1.0, 0.95, 0.88);
  vec3 col = mix(cool, warm, smoothstep(0.25, 0.9, uv.y) * 0.6 + n * 0.25);

  float a = clamp(density * 0.95, 0.0, 0.86);
  outColor = vec4(col * a, a);
}
`;

export const flowFrag = `precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uScale;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float a = hash(i), b = hash(i + vec2(1,0)), c = hash(i + vec2(0,1)), d = hash(i + vec2(1,1));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 p = uv * uScale;
  float t = uTime * 0.1;
  vec2 flow = vec2(
    noise(p + vec2(t, 0.0)) - 0.5,
    noise(p + vec2(0.0, t)) - 0.5
  );
  p += flow * 3.0;
  float v = noise(p);
  vec3 col = mix(uColorA, uColorB, v);
  col *= 0.5 + v * 0.9;
  gl_FragColor = vec4(col, 1.0);
}`;

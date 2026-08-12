export const metalFrag = `precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
uniform float uSpeed;

vec3 hash3(vec3 p) {
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
  return fract(sin(p) * 43758.5453);
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n = 0.0;
  for (int x = 0; x <= 1; x++) for (int y = 0; y <= 1; y++) for (int z = 0; z <= 1; z++) {
    vec3 o = vec3(float(x), float(y), float(z));
    n += (1.0 - abs(f.x - o.x)) * (1.0 - abs(f.y - o.y)) * (1.0 - abs(f.z - o.z)) * hash3(i + o).x;
  }
  return n;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float t = uTime * uSpeed * 0.2;
  vec3 p = vec3(uv * 3.0, t);
  float v = noise(p);
  v = pow(v, 1.5);
  vec3 col = uColor * (0.2 + v * 1.6);
  // metallic highlights
  col += vec3(1.0) * smoothstep(0.7, 0.9, v);
  gl_FragColor = vec4(col, 1.0);
}`;

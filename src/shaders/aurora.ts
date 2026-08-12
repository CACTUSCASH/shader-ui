export const auroraFrag = `precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uSpeed;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float a = hash(i), b = hash(i + vec2(1,0)), c = hash(i + vec2(0,1)), d = hash(i + vec2(1,1));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float t = uTime * uSpeed * 0.15;
  float band1 = smoothstep(0.3, 0.5, noise(vec2(uv.x * 3.0 + t, uv.y * 6.0)));
  float band2 = smoothstep(0.4, 0.6, noise(vec2(uv.x * 4.0 - t * 1.3, uv.y * 5.0 + 2.0)));
  float band3 = smoothstep(0.35, 0.55, noise(vec2(uv.x * 5.0 + t * 0.7, uv.y * 7.0 + 5.0)));
  vec3 col = vec3(0.0);
  col += uColorA * band1 * (1.0 - uv.y * 0.6);
  col += uColorB * band2 * (0.8 - uv.y * 0.4);
  col += uColorC * band3 * (0.6 - uv.y * 0.3);
  col = pow(col, vec3(0.85));
  gl_FragColor = vec4(col, 1.0);
}`;

export type Uniforms = Record<string, number | number[]>;

export function createGLRunner(canvas: HTMLCanvasElement, frag: string, uniforms: () => Uniforms) {
  const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  if (!gl) throw new Error("WebGL not supported");

  const vertShader = `
    attribute vec2 pos;
    void main() { gl_Position = vec4(pos, 0.0, 1.0); }
  `;

  const prog = gl.createProgram()!;
  const vs = gl.createShader(gl.VERTEX_SHADER)!;
  const fs = gl.createShader(gl.FRAGMENT_SHADER)!;

  gl.shaderSource(vs, vertShader);
  gl.compileShader(vs);
  gl.shaderSource(fs, frag);
  gl.compileShader(fs);

  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    throw new Error("frag shader compile failed: " + gl.getShaderInfoLog(fs));
  }

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const loc = gl.getAttribLocation(prog, "pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uniformCache: Record<string, WebGLUniformLocation | null> = {};
  function setUniform(name: string, value: number | number[]) {
    if (!(name in uniformCache)) uniformCache[name] = gl!.getUniformLocation(prog, name);
    const l = uniformCache[name];
    if (!l) return;
    if (typeof value === "number") gl!.uniform1f(l, value);
    else if (value.length === 2) gl!.uniform2fv(l, value);
    else if (value.length === 3) gl!.uniform3fv(l, value);
    else if (value.length === 4) gl!.uniform4fv(l, value);
  }

  let raf = 0;
  let alive = true;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    gl!.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener("resize", resize);

  function tick() {
    if (!alive) return;
    setUniform("uResolution", [canvas.width, canvas.height]);
    setUniform("uTime", performance.now() / 1000);
    for (const [k, v] of Object.entries(uniforms())) setUniform(k, v);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
  };
}

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [((n >> 16) & 0xff) / 255, ((n >> 8) & 0xff) / 255, (n & 0xff) / 255];
}

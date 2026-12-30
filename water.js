// The water behind the contact section. It reflects the current sky and ripples under the pointer.
(() => {
  const canvas = $("water"), box = $("contact");
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return canvas.remove(); // the section keeps its CSS gradient

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DROPS = 10;
  const vertex = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";
  const fragment = `precision highp float;
    uniform vec2 size; uniform float t; uniform vec3 near, middle, deep, orb; uniform vec3 drops[${DROPS}];
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / size; float aspect = size.x / size.y, v = 1. - uv.y;
      // Waves shrink toward the far shore at the top.
      float z = 1. / (v + .16);
      vec2 w = vec2((uv.x - .5) * aspect * z, z * 1.7);
      vec2 g = vec2(noise(w * vec2(5., 9.) + vec2(t * .25, t * .55)) - .5, noise(w * vec2(3., 12.) + vec2(9. - t * .2, t * .7)) - .5);
      vec2 s = vec2(uv.x * aspect, uv.y);
      for (int i = 0; i < ${DROPS}; i++) {
        float age = t - drops[i].z;
        if (age < 0. || age > 5.) continue;
        vec2 d = (s - drops[i].xy) * vec2(1., 1.9); float len = length(d) + .0001;
        float ring = exp(-pow((len - age * .2) * 16., 2.)) * exp(-age * .9);
        g += d / len * sin(len * 90. - age * 18.) * ring * 1.5;
      }
      float y = v + g.y * .07, x = uv.x + g.x * .05;
      vec3 c = mix(near, middle, smoothstep(0., .28, y));
      c = mix(c, deep, smoothstep(.3, 1.05, y));
      c += (g.y + g.x * .4) * .07;
      float path = exp(-pow((x - .82) * aspect * 3.4 / (.35 + v), 2.));
      float glint = smoothstep(.5, .86, noise(w * vec2(9., 26.) + vec2(t * .5, t * 1.1)) + g.y * .5);
      // On narrow screens the glare would sit under the text, so it fades.
      c = mix(c, orb, path * glint * mix(.2, .75, smoothstep(.6, 1.4, aspect)));
      gl_FragColor = vec4(c, 1.);
    }`;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Water shader failed:", gl.getProgramInfoLog(program));
    return canvas.remove();
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  const at = (name) => gl.getUniformLocation(program, name);

  const drops = new Float32Array(DROPS * 3).fill(-100);
  let slot = 0, last = [0, 0], visible = false, running = false, recolor = Infinity;
  const now = () => performance.now() / 1000;

  // A 1px canvas turns any CSS color format into bytes.
  const swatch = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  function readColors() {
    const css = getComputedStyle(document.documentElement);
    for (const [uniform, name] of [["near", "--deep-1"], ["middle", "--deep-2"], ["deep", "--deep-3"], ["orb", "--orb"]]) {
      swatch.fillStyle = css.getPropertyValue(name);
      swatch.fillRect(0, 0, 1, 1);
      const [r, g, b] = swatch.getImageData(0, 0, 1, 1).data;
      gl.uniform3f(at(uniform), r / 255, g / 255, b / 255);
    }
  }

  function render() {
    running = visible && !still;
    if (now() < recolor) readColors();
    gl.uniform1f(at("t"), now());
    gl.uniform3fv(at("drops"), drops);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (running) requestAnimationFrame(render);
  }

  function resize() {
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = box.clientWidth * scale;
    canvas.height = box.clientHeight * scale;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at("size"), canvas.width, canvas.height);
    if (!running) render();
  }

  readColors();
  recolor = 0;
  new ResizeObserver(resize).observe(box);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !running) { readColors(); render(); }
  }).observe(box);
  addEventListener("sky", () => {
    recolor = now() + 1.5;
    if (!running) { readColors(); render(); }
  });
  box.addEventListener("pointermove", (e) => {
    const r = box.getBoundingClientRect(), x = e.clientX - r.left, y = r.bottom - e.clientY;
    if (Math.hypot(x - last[0], y - last[1]) < 70) return;
    last = [x, y];
    drops.set([x / r.height, y / r.height, now()], slot * 3);
    slot = (slot + 1) % DROPS;
  });
})();

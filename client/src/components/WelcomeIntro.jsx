import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const EMBERS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 17) % 88)}%`,
  delay: (i % 7) * 0.22,
  duration: 1.7 + (i % 4) * 0.35,
  size: 2.5 + (i % 3) * 1.8
}));

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const NOISE_GLSL = `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * snoise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  vec3 emeraldFireColor(float temp) {
    vec3 deepTeal = vec3(0.01, 0.34, 0.22);
    vec3 emerald  = vec3(0.06, 0.74, 0.52);
    vec3 bright   = vec3(0.28, 0.94, 0.68);
    vec3 hotCore  = vec3(0.90, 1.00, 0.95);
    vec3 col = mix(deepTeal, emerald, smoothstep(0.05, 0.42, temp));
    col = mix(col, bright, smoothstep(0.38, 0.72, temp));
    col = mix(col, hotCore, smoothstep(0.70, 0.98, temp));
    return col;
  }
`;

// Single-pass shader rendering 32 independent 3D fBM flames above every letter
const MULTI_LETTER_FRAG_SRC = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform int u_count;
  uniform vec4 u_chars[32]; // (centerX, baseY, halfWidth, flameHeight) in normalized [0..1] stage UV
  ${NOISE_GLSL}

  void main() {
    float totalDensity = 0.0;
    for (int i = 0; i < 32; i++) {
      if (i >= u_count) break;
      vec4 ch = u_chars[i];
      float dx = (v_uv.x - ch.x) / max(ch.z, 0.004);
      float dy = (v_uv.y - ch.y) / max(ch.w, 0.01);
      if (dy < -0.05 || dy > 1.05 || abs(dx) > 1.8) continue;

      float seed = float(i + 1) * 3.17;
      float y = clamp(dy, 0.0, 1.0);
      float sway = snoise(vec2(y * 3.1 - u_time * 3.6, seed)) * 0.34 * y;
      float dist = abs(dx - sway) / mix(0.92, 0.14, pow(y, 0.75));
      float cone = 1.0 - smoothstep(0.12, 1.05, dist);

      float n1 = fbm(vec2(dx * 2.5 + seed, y * 3.6 - u_time * 4.4));
      float n2 = fbm(vec2(dx * 5.0 - seed * 0.7, y * 6.2 - u_time * 6.2));
      float d = cone * (0.68 + 0.56 * n1 + 0.25 * n2);
      d *= smoothstep(-0.02, 0.14, y) * (1.0 - smoothstep(0.55, 1.0, y));
      totalDensity = max(totalDensity, d);
    }

    float temp = clamp(totalDensity * 1.38, 0.0, 1.0);
    vec3 col = emeraldFireColor(temp);
    float alpha = smoothstep(0.11, 0.56, totalDensity);
    gl_FragColor = vec4(col * (1.0 + temp * 0.65), alpha);
  }
`;

const BURN_FRAG_SRC = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_progress;
  uniform float u_time;
  uniform vec2 u_res;
  ${NOISE_GLSL}

  void main() {
    vec2 aspectUv = vec2(v_uv.x * (u_res.x / max(u_res.y, 1.0)), v_uv.y);
    float n1 = fbm(aspectUv * 3.4 + vec2(0.0, -u_time * 0.8));
    float n2 = fbm(aspectUv * 9.5 + vec2(u_time * 0.4, -u_time * 1.6));

    float burnFront = u_progress * 1.32 - 0.12;
    float edgeDist = (v_uv.y + n1 * 0.14 + n2 * 0.05) - burnFront;

    float flameBand = smoothstep(-0.05, 0.02, edgeDist) * (1.0 - smoothstep(0.02, 0.20, edgeDist));
    float flameDetail = clamp(flameBand * (0.85 + 0.65 * n2 + 0.4 * n1), 0.0, 1.0);

    float charMask = smoothstep(-0.02, 0.03, edgeDist) * (1.0 - smoothstep(0.03, 0.08, edgeDist));
    vec3 col = mix(vec3(0.02, 0.06, 0.04) * charMask, emeraldFireColor(flameDetail), smoothstep(0.08, 0.35, flameDetail));
    float alpha = max(charMask * 0.75, smoothstep(0.05, 0.45, flameDetail));

    gl_FragColor = vec4(col * 1.35, alpha);
  }
`;

function createShaderProgram(gl, vertSrc, fragSrc) {
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragSrc));
  gl.linkProgram(prog);
  return prog;
}

function StageLetterFlames({ stageRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    const prog = createShaderProgram(gl, VERT_SRC, MULTI_LETTER_FRAG_SRC);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(prog, "u_time");
    const countLoc = gl.getUniformLocation(prog, "u_count");
    const charsLoc = gl.getUniformLocation(prog, "u_chars[0]");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const charVecs = new Float32Array(32 * 4);
    let charCount = 0;

    function measureChars() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);

      const spans = stage.querySelectorAll(".flame-char");
      charCount = Math.min(32, spans.length);
      for (let i = 0; i < charCount; i++) {
        const cr = spans[i].getBoundingClientRect();
        const cx = (cr.left + cr.width / 2 - rect.left) / rect.width;
        const baseY = 1.0 - (cr.top + cr.height * 0.28 - rect.top) / rect.height;
        const hw = Math.max(0.012, (cr.width * 0.72) / rect.width);
        const fh = Math.max(0.28, (cr.height * 1.45) / rect.height);
        charVecs[i * 4 + 0] = cx;
        charVecs[i * 4 + 1] = baseY;
        charVecs[i * 4 + 2] = hw;
        charVecs[i * 4 + 3] = fh;
      }
    }

    measureChars();
    window.addEventListener("resize", measureChars);

    let rafId = 0;
    const start = performance.now();
    function render(now) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform1i(countLoc, charCount);
      gl.uniform4fv(charsLoc, charVecs);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    }
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measureChars);
    };
  }, [stageRef]);

  return <canvas ref={canvasRef} className="all-letters-flame-canvas" aria-hidden="true" />;
}

function FlamingWord({ text, className = "" }) {
  return (
    <span className={className}>
      {Array.from(text).map((ch, idx) =>
        ch === " " ? (
          <span key={idx} className="flame-space">&nbsp;</span>
        ) : (
          <span key={idx} className="flame-char">{ch}</span>
        )
      )}
    </span>
  );
}

function BurnTransitionWebGL({ active, overlayRef, onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false });

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = (canvas.width = window.innerWidth * dpr);
    const h = (canvas.height = window.innerHeight * dpr);
    const duration = 1450;
    const start = performance.now();
    let rafId = 0;

    if (!gl) {
      function fallbackTick(now) {
        const p = Math.min(1, (now - start) / duration);
        if (overlayRef.current) overlayRef.current.style.clipPath = `inset(0 0 ${p * 100}% 0)`;
        if (p < 1) rafId = requestAnimationFrame(fallbackTick);
        else onDone?.();
      }
      rafId = requestAnimationFrame(fallbackTick);
      return () => cancelAnimationFrame(rafId);
    }

    gl.viewport(0, 0, w, h);
    const prog = createShaderProgram(gl, VERT_SRC, BURN_FRAG_SRC);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const progLoc = gl.getUniformLocation(prog, "u_progress");
    const timeLoc = gl.getUniformLocation(prog, "u_time");
    const resLoc = gl.getUniformLocation(prog, "u_res");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    function render(now) {
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / duration);
      const ease = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;

      if (overlayRef.current) {
        const clipPct = Math.min(100, Math.max(0, ease * 106));
        overlayRef.current.style.clipPath = `inset(0 0 ${clipPct}% 0)`;
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(progLoc, ease);
      gl.uniform1f(timeLoc, elapsed * 0.001);
      gl.uniform2f(resLoc, w, h);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (raw < 1) {
        rafId = requestAnimationFrame(render);
      } else {
        onDone?.();
      }
    }

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [active, overlayRef, onDone]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="burn-transition-canvas" aria-hidden="true" />;
}

export default function WelcomeIntro({ onFinish }) {
  const [burning, setBurning] = useState(false);
  const [gone, setGone] = useState(false);
  const overlayRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setBurning(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (gone) return null;

  const handleBurnDone = () => {
    setGone(true);
    onFinish?.();
  };

  return (
    <>
      <div ref={overlayRef} className="fire-intro-overlay" aria-label="Welcome Screen">
        <div className="fire-glow-bg" aria-hidden="true" />

        <div className="fire-embers" aria-hidden="true">
          {EMBERS.map((e) => (
            <motion.span
              key={e.id}
              className="ember-spark"
              style={{ left: e.left, width: e.size, height: e.size }}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: -260, opacity: [0, 0.95, 0] }}
              transition={{
                duration: e.duration,
                delay: e.delay,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          ))}
        </div>

        <div className="fire-intro-content">
          <motion.div
            className="fire-emblem"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: [0.6, 1.08, 1], opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span>&#10022;</span>
          </motion.div>

          <div ref={stageRef} className="fire-title-stage">
            <StageLetterFlames stageRef={stageRef} />
            <motion.h1
              className="fire-title"
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <FlamingWord text="Welcome to" />{" "}
              <FlamingWord text="Tahseen's Portfolio" className="fire-text-flow" />
            </motion.h1>
          </div>

          <motion.p
            className="fire-tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            Python Developer &bull; Data Analyst &bull; Crafting Intelligent Systems
          </motion.p>

          <motion.div
            className="fire-bar-track"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="fire-bar-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>
        </div>

        <button
          type="button"
          className="fire-skip-btn"
          onClick={() => setBurning(true)}
        >
          Enter Portfolio &rarr;
        </button>
      </div>

      <BurnTransitionWebGL active={burning} overlayRef={overlayRef} onDone={handleBurnDone} />
    </>
  );
}

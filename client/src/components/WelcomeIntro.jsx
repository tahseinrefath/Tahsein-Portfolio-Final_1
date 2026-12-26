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

// Shared 2D/3D Simplex + FBM noise for volumetric 3D emerald flames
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
    vec3 deepTeal = vec3(0.01, 0.32, 0.20);
    vec3 emerald  = vec3(0.06, 0.72, 0.50);
    vec3 bright   = vec3(0.25, 0.92, 0.66);
    vec3 hotCore  = vec3(0.88, 1.00, 0.94);
    vec3 col = mix(deepTeal, emerald, smoothstep(0.05, 0.42, temp));
    col = mix(col, bright, smoothstep(0.38, 0.72, temp));
    col = mix(col, hotCore, smoothstep(0.70, 0.98, temp));
    return col;
  }
`;

// Per-letter volumetric 3D flame shader
const LETTER_FRAG_SRC = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform float u_seed;
  ${NOISE_GLSL}

  void main() {
    vec2 uv = v_uv;
    // Center x in [-1, 1], y from 0 (bottom of flame) to 1 (tip)
    float x = (uv.x - 0.5) * 2.0;
    float y = uv.y;

    // Taper flame cone as y rises + add 3D turbulence
    float sway = snoise(vec2(y * 2.8 - u_time * 3.4, u_seed * 7.3)) * 0.28 * y;
    float dist = abs(x - sway) / mix(0.85, 0.14, pow(y, 0.75));
    float cone = 1.0 - smoothstep(0.15, 1.05, dist);

    float n = fbm(vec2(x * 2.6 + u_seed * 11.1, y * 3.8 - u_time * 4.2));
    float n2 = fbm(vec2(x * 5.2 - u_seed * 5.7, y * 6.5 - u_time * 6.1));

    float density = cone * (0.68 + 0.55 * n + 0.25 * n2);
    density *= smoothstep(0.0, 0.14, y) * (1.0 - smoothstep(0.55, 1.0, y));

    float temp = clamp(density * 1.35, 0.0, 1.0);
    vec3 col = emeraldFireColor(temp);
    float alpha = smoothstep(0.12, 0.58, density);

    gl_FragColor = vec4(col * (1.0 + temp * 0.6), alpha);
  }
`;

// Fullscreen 3D fBM burning-page dissolve shader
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

    // Burn sweeps from bottom (y=0) to top (y=1) with organic 3D jaggedness
    float burnFront = u_progress * 1.32 - 0.12;
    float edgeDist = (v_uv.y + n1 * 0.14 + n2 * 0.05) - burnFront;

    // Flame band right along edgeDist in [-0.06, +0.16]
    float flameBand = smoothstep(-0.05, 0.02, edgeDist) * (1.0 - smoothstep(0.02, 0.20, edgeDist));
    float flameDetail = clamp(flameBand * (0.85 + 0.65 * n2 + 0.4 * n1), 0.0, 1.0);

    // Subtle dark char ahead of the flame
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

function LetterFlame({ seed }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = 72 * dpr;
    canvas.height = 96 * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);

    const prog = createShaderProgram(gl, VERT_SRC, LETTER_FRAG_SRC);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(prog, "u_time");
    const seedLoc = gl.getUniformLocation(prog, "u_seed");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let rafId = 0;
    const start = performance.now();
    function render(now) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform1f(seedLoc, seed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    }
    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [seed]);

  return <canvas ref={canvasRef} className="letter-flame-canvas" aria-hidden="true" />;
}

function FlamingWord({ text, className = "", seedOffset = 0 }) {
  return (
    <span className={className}>
      {Array.from(text).map((ch, idx) => {
        if (ch === " ") return <span key={idx} className="flame-space">&nbsp;</span>;
        return (
          <span key={idx} className="flame-char-wrap">
            <LetterFlame seed={(seedOffset + idx + 1) * 1.37} />
            <span className="flame-char">{ch}</span>
          </span>
        );
      })}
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
      // Fallback if WebGL unavailable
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

          <motion.h1
            className="fire-title"
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <FlamingWord text="Welcome to" seedOffset={0} />{" "}
            <FlamingWord text="Tahseen's Portfolio" className="fire-text-flow" seedOffset={12} />
          </motion.h1>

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

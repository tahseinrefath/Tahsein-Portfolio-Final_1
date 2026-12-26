import { useEffect, useRef } from "react";

function drawCornerWeb(ctx, cx, cy, startAngle, endAngle, maxR) {
  const spokes = 11;
  const rings = 9;
  const angles = [];
  for (let i = 0; i < spokes; i++) {
    const jitter = (Math.sin(i * 4.3) * 0.04);
    angles.push(startAngle + ((endAngle - startAngle) * i) / (spokes - 1) + jitter);
  }

  // Radial silk anchor spokes
  ctx.lineWidth = 0.85;
  ctx.strokeStyle = "rgba(215, 235, 228, 0.16)";
  for (const a of angles) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
    ctx.stroke();
  }

  // Organic sagging catenary spiral rings
  for (let rIdx = 1; rIdx <= rings; rIdx++) {
    const baseR = (maxR * Math.pow(rIdx / rings, 1.15));
    ctx.beginPath();
    ctx.strokeStyle = `rgba(215, 235, 228, ${0.08 + (rIdx / rings) * 0.09})`;
    ctx.lineWidth = 0.7;

    for (let i = 0; i < angles.length - 1; i++) {
      const a1 = angles[i];
      const a2 = angles[i + 1];
      const r1 = baseR * (0.94 + Math.sin(i * 2.1 + rIdx) * 0.06);
      const r2 = baseR * (0.94 + Math.sin((i + 1) * 2.1 + rIdx) * 0.06);
      const x1 = cx + Math.cos(a1) * r1;
      const y1 = cy + Math.sin(a1) * r1;
      const x2 = cx + Math.cos(a2) * r2;
      const y2 = cy + Math.sin(a2) * r2;

      const midA = (a1 + a2) / 2;
      const sagR = ((r1 + r2) / 2) * 0.88; // inward sag between spokes
      const mx = cx + Math.cos(midA) * sagR;
      const my = cy + Math.sin(midA) * sagR;

      if (i === 0) ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, x2, y2);
    }
    ctx.stroke();
  }
}

function drawRealisticSpider(ctx, spider) {
  const { x, y, angle, scale, gait } = spider;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  // Soft 3D contact shadow
  ctx.save();
  ctx.translate(2, 4);
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.beginPath();
  ctx.ellipse(-6, 0, 7.5, 5.2, 0, 0, Math.PI * 2);
  ctx.ellipse(4.5, 0, 4.4, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 8 articulated 3-segment legs with alternating tetrapod gait
  const legSpecs = [
    { side: -1, baseX: 5.5, baseY: -2.2, reachX: 16, reachY: -13, phase: 0 },
    { side: -1, baseX: 3.0, baseY: -2.8, reachX: 7, reachY: -17, phase: Math.PI },
    { side: -1, baseX: 0.5, baseY: -2.8, reachX: -5, reachY: -16, phase: 0 },
    { side: -1, baseX: -2.0, baseY: -2.2, reachX: -15, reachY: -12, phase: Math.PI },
    { side: 1, baseX: 5.5, baseY: 2.2, reachX: 16, reachY: 13, phase: Math.PI },
    { side: 1, baseX: 3.0, baseY: 2.8, reachX: 7, reachY: 17, phase: 0 },
    { side: 1, baseX: 0.5, baseY: 2.8, reachX: -5, reachY: 16, phase: Math.PI },
    { side: 1, baseX: -2.0, baseY: 2.2, reachX: -15, reachY: 12, phase: 0 }
  ];

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const leg of legSpecs) {
    const stride = Math.sin(gait + leg.phase);
    const lift = Math.max(0, Math.cos(gait + leg.phase)) * 2.2;

    const tipX = leg.reachX + stride * 3.8;
    const tipY = leg.reachY + leg.side * lift * 0.5;
    const kneeX = (leg.baseX + tipX) * 0.52 + stride * 1.4;
    const kneeY = (leg.baseY + tipY) * 0.52 + leg.side * (4.2 + lift);

    // Femur (thicker upper segment)
    ctx.strokeStyle = "#1b1f24";
    ctx.lineWidth = 1.65;
    ctx.beginPath();
    ctx.moveTo(leg.baseX, leg.baseY);
    ctx.lineTo(kneeX, kneeY);
    ctx.stroke();

    // Tibia/Tarsus (tapered lower segment)
    ctx.strokeStyle = "#2b313a";
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(kneeX, kneeY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
  }

  // Pedipalps (front feelers)
  ctx.strokeStyle = "#262b33";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(8, -1.5);
  ctx.quadraticCurveTo(12, -3.5, 13.5, -1.8);
  ctx.moveTo(8, 1.5);
  ctx.quadraticCurveTo(12, 3.5, 13.5, 1.8);
  ctx.stroke();

  // Abdomen (posterior) with subtle dark-obsidian sheen
  const abdGrad = ctx.createRadialGradient(-7, -1.5, 1, -6, 0, 8);
  abdGrad.addColorStop(0, "#38414d");
  abdGrad.addColorStop(0.55, "#151920");
  abdGrad.addColorStop(1, "#080a0d");
  ctx.fillStyle = abdGrad;
  ctx.beginPath();
  ctx.ellipse(-6, 0, 7.2, 5.0, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cephalothorax (anterior)
  const cephGrad = ctx.createRadialGradient(4, -1, 0.5, 4.2, 0, 4.5);
  cephGrad.addColorStop(0, "#424c59");
  cephGrad.addColorStop(0.65, "#181c24");
  cephGrad.addColorStop(1, "#090b0f");
  ctx.fillStyle = cephGrad;
  ctx.beginPath();
  ctx.ellipse(4.2, 0, 4.4, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle eye glint
  ctx.fillStyle = "rgba(167, 243, 208, 0.55)";
  ctx.beginPath();
  ctx.arc(7.6, -1.0, 0.55, 0, Math.PI * 2);
  ctx.arc(7.6, 1.0, 0.55, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export default function SpiderEffects() {
  const webCanvasRef = useRef(null);
  const spiderCanvasRef = useRef(null);

  useEffect(() => {
    const webCanvas = webCanvasRef.current;
    const spiderCanvas = spiderCanvasRef.current;
    if (!webCanvas || !spiderCanvas) return;
    const wCtx = webCanvas.getContext("2d");
    const sCtx = spiderCanvas.getContext("2d");
    if (!wCtx || !sCtx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;

    function renderWebs() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      webCanvas.width = vw * dpr;
      webCanvas.height = vh * dpr;
      wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wCtx.clearRect(0, 0, vw, vh);

      spiderCanvas.width = vw * dpr;
      spiderCanvas.height = vh * dpr;
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const webSize = vw < 640 ? 140 : 220;
      // Top-left and top-right corner cobwebs only
      drawCornerWeb(wCtx, 0, 0, 0.05, Math.PI / 2 - 0.05, webSize);
      drawCornerWeb(wCtx, vw, 0, Math.PI / 2 + 0.05, Math.PI - 0.05, webSize * 0.95);
    }

    renderWebs();
    window.addEventListener("resize", renderWebs);

    // Only 2 spiders: one moving naturally around the top-left web, one on the top-right web
    const topSpiders = [
      {
        corner: "left",
        r: 72,
        theta: 0.65,
        targetR: 110,
        targetTheta: 0.95,
        x: 56,
        y: 44,
        angle: 0.8,
        scale: 0.86,
        gait: 0,
        pause: 0
      },
      {
        corner: "right",
        r: 84,
        theta: 2.35,
        targetR: 120,
        targetTheta: 2.05,
        x: vw - 60,
        y: 58,
        angle: 2.2,
        scale: 0.8,
        gait: 1.7,
        pause: 0.4
      }
    ];

    let last = performance.now();
    let rafId = 0;

    function tick(now) {
      const dt = Math.min(0.05, (now - last) * 0.001);
      last = now;
      const webSize = vw < 640 ? 140 : 220;

      sCtx.clearRect(0, 0, vw, vh);

      for (const sp of topSpiders) {
        if (sp.pause > 0) {
          sp.pause -= dt;
          drawRealisticSpider(sCtx, sp);
          continue;
        }

        const anchorX = sp.corner === "left" ? 0 : vw;
        const maxR = (sp.corner === "left" ? webSize : webSize * 0.95) * 0.88;
        const minTheta = sp.corner === "left" ? 0.14 : Math.PI / 2 + 0.14;
        const maxTheta = sp.corner === "left" ? Math.PI / 2 - 0.14 : Math.PI - 0.14;

        const tx = anchorX + Math.cos(sp.targetTheta) * sp.targetR;
        const ty = Math.sin(sp.targetTheta) * sp.targetR;
        const dx = tx - sp.x;
        const dy = ty - sp.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 10) {
          // Pick a new natural point anywhere on the web + brief pause
          sp.targetR = 26 + Math.random() * (maxR - 26);
          sp.targetTheta = minTheta + Math.random() * (maxTheta - minTheta);
          if (Math.random() < 0.45) sp.pause = 0.4 + Math.random() * 1.1;
        } else {
          const desiredAngle = Math.atan2(dy, dx);
          const diff = Math.atan2(Math.sin(desiredAngle - sp.angle), Math.cos(desiredAngle - sp.angle));
          sp.angle += diff * Math.min(1, dt * 6);
          const speed = 34;
          sp.x += Math.cos(sp.angle) * speed * dt;
          sp.y += Math.sin(sp.angle) * speed * dt;
          sp.gait += speed * 0.34 * dt;
        }

        drawRealisticSpider(sCtx, sp);
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", renderWebs);
    };
  }, []);

  return (
    <div className="spider-effects-layer" aria-hidden="true">
      <canvas ref={webCanvasRef} className="spider-web-canvas" />
      <canvas ref={spiderCanvasRef} className="spider-crawl-canvas" />
    </div>
  );
}

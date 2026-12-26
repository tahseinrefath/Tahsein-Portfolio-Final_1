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

      const webSize = vw < 640 ? 130 : 210;
      // Top-left corner cobweb
      drawCornerWeb(wCtx, 0, 0, 0.05, Math.PI / 2 - 0.05, webSize);
      // Top-right corner cobweb
      drawCornerWeb(wCtx, vw, 0, Math.PI / 2 + 0.05, Math.PI - 0.05, webSize * 0.92);
      // Bottom-left corner cobweb
      drawCornerWeb(wCtx, 0, vh, -Math.PI / 2 + 0.05, -0.05, webSize * 0.85);
    }

    renderWebs();
    window.addEventListener("resize", renderWebs);

    // 3 edge-crawling spiders + 1 silk-descending corner spider
    const spiders = [
      { x: 26, y: 120, angle: Math.PI / 2, speed: 34, scale: 0.9, gait: 0, pause: 0, targetAngle: Math.PI / 2, side: "left" },
      { x: vw - 26, y: vh * 0.42, angle: -Math.PI / 2, speed: 28, scale: 0.8, gait: 1.5, pause: 0, targetAngle: -Math.PI / 2, side: "right" },
      { x: 64, y: vh - 28, angle: -0.35, speed: 30, scale: 0.72, gait: 3.1, pause: 0, targetAngle: -0.35, side: "roam" }
    ];

    const silkSpider = {
      x: vw < 640 ? 48 : 88,
      y: 28,
      minY: 24,
      maxY: vw < 640 ? 140 : 210,
      dir: 1,
      angle: Math.PI / 2,
      scale: 0.78,
      gait: 0
    };

    let last = performance.now();
    let rafId = 0;

    function tick(now) {
      const dt = Math.min(0.05, (now - last) * 0.001);
      last = now;

      sCtx.clearRect(0, 0, vw, vh);

      // Update & draw silk-descending spider in top-left cobweb
      silkSpider.x = vw < 640 ? 48 : 88;
      silkSpider.y += silkSpider.dir * 18 * dt;
      silkSpider.gait += 3.6 * dt;
      if (silkSpider.y >= silkSpider.maxY) {
        silkSpider.dir = -1;
        silkSpider.angle = -Math.PI / 2;
      } else if (silkSpider.y <= silkSpider.minY) {
        silkSpider.dir = 1;
        silkSpider.angle = Math.PI / 2;
      }

      // Silk thread from top edge to spider
      sCtx.strokeStyle = "rgba(215, 235, 228, 0.22)";
      sCtx.lineWidth = 0.8;
      sCtx.beginPath();
      sCtx.moveTo(silkSpider.x, 0);
      sCtx.lineTo(silkSpider.x, silkSpider.y);
      sCtx.stroke();
      drawRealisticSpider(sCtx, silkSpider);

      // Update & draw natural crawling spiders
      for (const sp of spiders) {
        if (sp.pause > 0) {
          sp.pause -= dt;
          drawRealisticSpider(sCtx, sp);
          continue;
        }

        // Occasional brief natural pause
        if (Math.random() < 0.004) {
          sp.pause = 0.5 + Math.random() * 1.1;
        }

        // Gentle organic steering
        sp.targetAngle += (Math.random() - 0.5) * 0.14;
        // Keep left/right spiders mostly near the sides, roaming spider free
        if (sp.side === "left" && sp.x > Math.min(180, vw * 0.24)) sp.targetAngle = Math.PI;
        if (sp.side === "right" && sp.x < Math.max(vw - 180, vw * 0.76)) sp.targetAngle = 0;

        // Bounce softly off viewport edges
        if (sp.x < 18) sp.targetAngle = (Math.random() - 0.5) * 1.1;
        if (sp.x > vw - 18) sp.targetAngle = Math.PI + (Math.random() - 0.5) * 1.1;
        if (sp.y < 18) sp.targetAngle = Math.PI / 2 + (Math.random() - 0.5) * 1.1;
        if (sp.y > vh - 18) sp.targetAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.1;

        const diff = Math.atan2(Math.sin(sp.targetAngle - sp.angle), Math.cos(sp.targetAngle - sp.angle));
        sp.angle += diff * Math.min(1, dt * 4.5);

        sp.x += Math.cos(sp.angle) * sp.speed * dt;
        sp.y += Math.sin(sp.angle) * sp.speed * dt;
        sp.gait += sp.speed * 0.34 * dt;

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

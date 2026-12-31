/**
 * Live AI Neural-Architecture & Signal-Pulse Canvas
 * Renders multi-node neural topology with animated glowing inference pulses
 * traveling along synaptic edges. Theme-aware (Light / Obsidian / Cobalt).
 */
export function initBackgroundCanvas(canvas) {
  if (!canvas) return () => {};
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return () => {};

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let nodes = [];
  let pulses = [];
  const pointer = { x: -9999, y: -9999, active: false };

  function getPalette() {
    const theme = document.documentElement.getAttribute("data-theme") || "light";
    if (theme === "obsidian") {
      return {
        grid: "rgba(255, 255, 255, 0.028)",
        edgePrimary: [59, 130, 246],
        edgeAccent: [212, 175, 55],
        nodePrimary: "rgba(148, 163, 184, 0.55)",
        nodeAccent: "rgba(212, 175, 55, 0.8)",
        pulseCore: "rgba(244, 244, 245, 0.95)",
        pulseGlow: "rgba(59, 130, 246, 0.45)",
        edgeAlpha: 0.22
      };
    }
    if (theme === "cobalt") {
      return {
        grid: "rgba(56, 189, 248, 0.04)",
        edgePrimary: [56, 189, 248],
        edgeAccent: [226, 183, 75],
        nodePrimary: "rgba(125, 211, 252, 0.6)",
        nodeAccent: "rgba(226, 183, 75, 0.85)",
        pulseCore: "rgba(240, 249, 255, 0.96)",
        pulseGlow: "rgba(56, 189, 248, 0.55)",
        edgeAlpha: 0.26
      };
    }
    // Editorial Light (default)
    return {
      grid: "rgba(15, 23, 42, 0.042)",
      edgePrimary: [29, 78, 216],
      edgeAccent: [14, 165, 233],
      nodePrimary: "rgba(30, 64, 175, 0.42)",
      nodeAccent: "rgba(14, 116, 144, 0.58)",
      pulseCore: "rgba(29, 78, 216, 0.92)",
      pulseGlow: "rgba(37, 99, 235, 0.28)",
      edgeAlpha: 0.2
    };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 768 ? 34 : 64;
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: i % 5 === 0 ? 2.8 : 1.7,
      accent: i % 4 === 0,
      phase: Math.random() * Math.PI * 2
    }));
    pulses = [];
  }

  function drawNeuralGrid(palette) {
    const step = width < 768 ? 64 : 84;
    ctx.strokeStyle = palette.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y <= height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();
  }

  function tick(ts) {
    const palette = getPalette();
    ctx.clearRect(0, 0, width, height);
    drawNeuralGrid(palette);

    const maxDist = width < 768 ? 130 : 170;
    const activeEdges = [];

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      if (pointer.active) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 14 && dist < 190) {
          n.x += (dx / dist) * 0.45;
          n.y += (dy / dist) * 0.45;
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < maxDist) {
          const proximity = 1 - dist / maxDist;
          const rgb = n.accent || m.accent ? palette.edgeAccent : palette.edgePrimary;
          ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${proximity * palette.edgeAlpha})`;
          ctx.lineWidth = 0.9 + proximity * 0.6;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();

          if (activeEdges.length < 40 && proximity > 0.35) {
            activeEdges.push([n, m]);
          }
        }
      }
    }

    // Spawn AI inference signal pulses traveling across neural edges
    const maxPulses = width < 768 ? 8 : 16;
    if (activeEdges.length > 0 && pulses.length < maxPulses && Math.random() < 0.24) {
      const [a, b] = activeEdges[Math.floor(Math.random() * activeEdges.length)];
      pulses.push({
        from: a,
        to: b,
        t: 0,
        speed: 0.014 + Math.random() * 0.018
      });
    }

    for (let k = pulses.length - 1; k >= 0; k--) {
      const p = pulses[k];
      p.t += p.speed;
      if (p.t >= 1) {
        pulses.splice(k, 1);
        continue;
      }
      const px = p.from.x + (p.to.x - p.from.x) * p.t;
      const py = p.from.y + (p.to.y - p.from.y) * p.t;

      ctx.fillStyle = palette.pulseGlow;
      ctx.beginPath();
      ctx.arc(px, py, 5.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.pulseCore;
      ctx.beginPath();
      ctx.arc(px, py, 2.0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Render neural nodes with gentle breathing ring on key nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const breathe = 0.85 + 0.25 * Math.sin(ts * 0.002 + n.phase);
      ctx.fillStyle = n.accent ? palette.nodeAccent : palette.nodePrimary;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * breathe, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function onPointerMove(e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }

  function onPointerLeave() {
    pointer.active = false;
  }

  function onVisibility() {
    if (document.hidden && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  resize();
  rafId = window.requestAnimationFrame(tick);

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onPointerLeave);
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerleave", onPointerLeave);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

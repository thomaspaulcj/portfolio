"use client";

import { useEffect, useRef, useState } from "react";

export default function Sculpture() {
  const canvasRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [paused, setPaused] = useState(false);
  const [shape, setShape] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame;
    let lastTime = 0;
    let rotation = 0.3;
    let visible = true;
    const draw = (time = 0) => {
      if (time - lastTime < 32 && time !== 0) {
        frame = requestAnimationFrame(draw);
        return;
      }
      const delta = lastTime ? Math.min((time - lastTime) / 1000, .1) : 0;
      lastTime = time;
      if (!paused && !reduced.matches && visible && !document.hidden) rotation += delta * .18;
      context.clearRect(0, 0, width, height);
      const tiltX = .9 + (reduced.matches ? 0 : pointer.current.y * .25);
      const tiltY = rotation + (reduced.matches ? 0 : pointer.current.x * .3);
      const scale = Math.min(width, height) * .205;
      const project = (x, y, z) => {
        const ry = y * Math.cos(tiltX) - z * Math.sin(tiltX);
        const rz = y * Math.sin(tiltX) + z * Math.cos(tiltX);
        const rx = x * Math.cos(tiltY) + rz * Math.sin(tiltY);
        const zz = -x * Math.sin(tiltY) + rz * Math.cos(tiltY);
        const perspective = 5 / (5 + zz);
        return [width / 2 + rx * scale * perspective, height / 2 + ry * scale * perspective, zz];
      };
      const rings = [];
      for (let i = 0; i < 70; i++) {
        const u = i / 70 * Math.PI * 2;
        const points = [];
        let depth = 0;
        for (let j = 0; j <= 70; j++) {
          const v = j / 70 * Math.PI * 2;
          const radius = 1.28 + (shape ? .22 * Math.cos(u * 3) : 0);
          const tube = .58 + (shape ? .1 * Math.sin(u * 3) : .07 * Math.cos(u * 4));
          const p = project((radius + tube * Math.cos(v)) * Math.cos(u), (radius + tube * Math.cos(v)) * Math.sin(u), tube * Math.sin(v) + (shape ? .3 * Math.sin(u * 3) : 0));
          points.push(p);
          depth += p[2];
        }
        rings.push({ points, depth: depth / 71, accent: i > 9 && i < 21 });
      }
      rings.sort((a, b) => b.depth - a.depth);
      for (const ring of rings) {
        const brightness = Math.max(.18, Math.min(1, .58 - ring.depth * .2));
        context.strokeStyle = ring.accent ? `rgba(255,110,60,${brightness})` : `rgba(198,190,226,${brightness})`;
        context.lineWidth = ring.accent ? 1.35 : .85;
        context.beginPath();
        ring.points.forEach(([x, y], i) => i ? context.lineTo(x, y) : context.moveTo(x, y));
        context.stroke();
      }
      if (visible && !paused && !reduced.matches) frame = requestAnimationFrame(draw);
    };
    const redraw = () => { cancelAnimationFrame(frame); lastTime = 0; draw(); };
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    });
    resize.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) redraw(); else cancelAnimationFrame(frame); });
    observer.observe(canvas);
    reduced.addEventListener("change", redraw);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect(); reduced.removeEventListener("change", redraw); };
  }, [paused, shape]);

  return (
    <div className="sculpture" onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      pointer.current = { x: (event.clientX - bounds.left) / bounds.width - .5, y: (event.clientY - bounds.top) / bounds.height - .5 };
    }} onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}>
      <div className="sculpture-cross cross-one" aria-hidden="true">+</div><div className="sculpture-cross cross-two" aria-hidden="true">+</div>
      <span className="sculpture-label">AN EXERCISE IN POSSIBILITY</span>
      <canvas ref={canvasRef} role="img" aria-label="An interactive wire sculpture, drawn in lavender and orange">An abstract circular wire sculpture.</canvas>
      <div className="sculpture-controls"><button type="button" onClick={() => setShape(value => 1 - value)} aria-label="Change sculpture form">Form {shape ? "B" : "A"} <span aria-hidden="true">⟳</span></button><span>MOVE YOUR POINTER. STAY CURIOUS.</span><button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? "Play" : "Pause"}</button></div>
    </div>
  );
}

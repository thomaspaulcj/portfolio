"use client";

import { useEffect, useRef, useState } from "react";

const modes = ["Systems", "Intelligence", "Experiments"];

export default function SignalEngine() {
  const canvas = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const mode = useRef(0);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let phase = 0;
    let last = 0;
    const resize = () => {
      const rect = surface.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = width * dpr;
      surface.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };
    const project = (x, y, z, turn) => {
      const angle = turn + pointer.current.x * 0.25;
      const rx = x * Math.cos(angle) - z * Math.sin(angle);
      const rz = x * Math.sin(angle) + z * Math.cos(angle);
      const tilt = 0.4 + pointer.current.y * 0.2;
      const ry = y * Math.cos(tilt) - rz * Math.sin(tilt);
      const depth = y * Math.sin(tilt) + rz * Math.cos(tilt);
      const scale = 3.6 / (3.6 - depth);
      const radius = Math.min(width, height) * 0.29;
      return [width / 2 + rx * radius * scale, height / 2 + ry * radius * scale, depth];
    };
    function draw(time) {
      if (!width || !height) return;
      if (!motion.matches && time) phase += Math.min(time - last || 16, 40) * 0.00014;
      last = time;
      ctx.clearRect(0, 0, width, height);
      const glow = ctx.createRadialGradient(width * 0.5, height * 0.5, 0, width * 0.5, height * 0.5, width * 0.5);
      glow.addColorStop(0, "rgba(239,94,53,.15)");
      glow.addColorStop(1, "rgba(239,94,53,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
      const count = mode.current === 1 ? 36 : 26;
      for (let ring = 0; ring < count; ring++) {
        ctx.beginPath();
        const latitude = (ring / count) * Math.PI * 2;
        for (let step = 0; step <= 160; step++) {
          const a = (step / 160) * Math.PI * 2;
          const ripple = mode.current === 2 ? Math.sin(a * 3 + latitude * 2 + phase * 3) * 0.16 : 0;
          const r = 0.78 + Math.cos(latitude) * 0.3 + ripple;
          let x = Math.cos(a) * r;
          let y = Math.sin(latitude) * 0.5;
          let z = Math.sin(a) * r;
          if (mode.current === 1) {
            x = Math.cos(a) * Math.cos(latitude);
            y = Math.sin(latitude);
            z = Math.sin(a) * Math.cos(latitude);
          }
          const p = project(x, y, z, phase);
          if (step === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
        }
        ctx.strokeStyle = `rgba(243,113,69,${0.18 + (ring / count) * 0.48})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
      for (let i = 0; i < 8; i++) {
        const a = phase * 2 + i * Math.PI / 4;
        const p = project(Math.cos(a) * 1.2, Math.sin(a * 2) * 0.5, Math.sin(a) * 1.2, phase);
        ctx.beginPath();
        ctx.arc(p[0], p[1], 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#ffd3a6";
        ctx.fill();
      }
    }
    const tick = (time) => {
      if (visible && !document.hidden && (!last || time - last > 30)) draw(time);
      if (!motion.matches) frame = requestAnimationFrame(tick);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    intersection.observe(surface);
    const start = () => { cancelAnimationFrame(frame); draw(0); if (!motion.matches) frame = requestAnimationFrame(tick); };
    motion.addEventListener("change", start);
    // A mode change also redraws for visitors who prefer reduced motion.
    surface.addEventListener("signal-change", start);
    start();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect(); motion.removeEventListener("change", start); surface.removeEventListener("signal-change", start); };
  }, []);

  return (
    <div className="signal-engine" onPointerMove={(event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      pointer.current = { x: (event.clientX - rect.left) / rect.width - 0.5, y: (event.clientY - rect.top) / rect.height - 0.5 };
    }} onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}>
      <div className="engine-top mono"><span>The signal engine</span><span>Live study</span></div>
      <canvas ref={canvas} aria-hidden="true" />
      <span className="engine-cross cross-one" aria-hidden="true">+</span><span className="engine-cross cross-two" aria-hidden="true">+</span>
      <div className="engine-bottom"><span className="mono">One idea.<br />Many possibilities.</span><span className="engine-hint mono">Move to explore</span></div>
      <div className="engine-modes" role="group" aria-label="Signal sculpture shape">
        {modes.map((label, index) => <button type="button" key={label} aria-pressed={selected === index} onClick={() => { mode.current = index; setSelected(index); canvas.current?.dispatchEvent(new Event("signal-change")); }}>{label}</button>)}
      </div>
    </div>
  );
}

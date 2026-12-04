"use client";

import { useEffect, useRef } from "react";

export default function HeroTitle() {
  const title = useRef(null);

  useEffect(() => {
    const element = title.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = (event) => {
      if (!fine.matches || reduced.matches || window.scrollY > window.innerHeight) return;
      element.style.setProperty("--px", (event.clientX / window.innerWidth).toFixed(3));
      element.style.setProperty("--py", (event.clientY / window.innerHeight).toFixed(3));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <h1 ref={title}>
      <span className="line"><span style={{ "--d": 0 }}>Full stack</span></span>
      <span className="line">
        <span style={{ "--d": 1 }}>
          developer
          <svg className="title-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 7v12H7" /></svg>
        </span>
      </span>
    </h1>
  );
}

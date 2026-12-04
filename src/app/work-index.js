"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "../lib/projects.mjs";
import ProjectFigure from "./figures";

const PEEK_WIDTH = 340;
const numberOf = (index) => String(index + 1).padStart(2, "0");

export default function WorkIndex() {
  const [hovered, setHovered] = useState(null);
  const [opened, setOpened] = useState(null);
  const peek = useRef(null);
  const activeIndex = hovered === opened ? -1 : projects.findIndex((project) => project.id === hovered);
  const active = projects[activeIndex];

  useEffect(() => {
    const hide = () => setHovered(null);
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, []);

  const follow = (event) => {
    if (event.pointerType !== "mouse" || !peek.current) return;
    const flip = event.clientX + 28 + PEEK_WIDTH > window.innerWidth;
    const x = flip ? event.clientX - 28 - PEEK_WIDTH : event.clientX + 28;
    peek.current.style.transform = `translate3d(${x}px, ${event.clientY - 110}px, 0)`;
  };

  return (
    <div className="work" onPointerMove={follow}>
      {projects.map((project, index) => (
        <details
          className="project"
          name="work"
          key={project.id}
          onToggle={(event) => {
            const isOpen = event.currentTarget.open;
            setOpened((current) => (isOpen ? project.id : current === project.id ? null : current));
          }}
        >
          <summary
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(project.id);
            }}
            onPointerLeave={() => setHovered(null)}
          >
            <span className="project-num">{numberOf(index)}</span>
            <span className="project-name">{project.name}</span>
            <span className="project-tagline">{project.tagline}</span>
            <span className="project-kind">{project.kind}</span>
            <span className="project-toggle" aria-hidden="true" />
          </summary>
          <div className="project-body">
            <div className="figure">
              <ProjectFigure id={project.id} number={numberOf(index)} caption={project.caption} />
            </div>
            <div className="project-text">
              <p>{project.description}</p>
              <ul className="chips">{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              {project.credit && <p className="credit">{project.credit}</p>}
              <p className="project-links">
                {project.links.map((link) => (
                  <a className="text-link" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </p>
            </div>
          </div>
        </details>
      ))}
      <div className="peek figure" ref={peek} data-on={active ? "true" : "false"} aria-hidden="true">
        {active && <ProjectFigure key={active.id} id={active.id} number={numberOf(activeIndex)} caption={active.caption} />}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "../lib/projects.mjs";
import ProjectFigure from "./figures";

const PEEK_WIDTH = 340;
const numberOf = (index) => String(index + 1).padStart(2, "0");

export default function WorkIndex() {
  const [view, setView] = useState("gallery");

  return (
    <div className="work">
      <div className="work-toolbar">
        <p className="mono">Ideas, made tangible.</p>
        <div className="view-switch pill" role="group" aria-label="Project view">
          {["gallery", "index"].map((mode) => (
            <button key={mode} type="button" aria-pressed={view === mode} onClick={() => setView(mode)}>
              {mode === "gallery" ? "Gallery" : "Index"}
            </button>
          ))}
        </div>
      </div>
      {view === "gallery" ? <ProjectGallery /> : <ProjectIndex />}
    </div>
  );
}

function ProjectDetails({ project }) {
  return (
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
  );
}

function ProjectGallery() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  const move = (direction) => setSelected((current) => (current + direction + projects.length) % projects.length);

  return (
    <div className="project-gallery">
      <div className="gallery-selector" role="group" aria-label="Choose a project">
        {projects.map((item, index) => (
          <button
            className="gallery-option"
            key={item.id}
            type="button"
            aria-label={`View ${item.name}`}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span className="mono">{numberOf(index)}<span aria-hidden="true">↗</span></span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>
      <article className="gallery-feature" aria-labelledby="gallery-title">
        <div className="gallery-art" key={project.id} aria-hidden="true">
          <div className="gallery-art-label mono"><span>Project study</span><span>{numberOf(selected)} / {numberOf(projects.length - 1)}</span></div>
          <span className="gallery-watermark">{numberOf(selected)}</span>
          <div className="gallery-blueprint figure">
            <ProjectFigure id={project.id} number={numberOf(selected)} caption={project.caption} />
          </div>
          <p className="gallery-art-caption mono">{project.caption}<span>↗</span></p>
        </div>
        <div className="gallery-copy">
          <div className="gallery-copy-top">
            <span className="mono">{project.kind}</span>
            <div className="gallery-controls">
              <button className="gallery-arrow" type="button" aria-label="Previous project" onClick={() => move(-1)}>←</button>
              <button className="gallery-arrow" type="button" aria-label="Next project" onClick={() => move(1)}>→</button>
            </div>
          </div>
          <div className="gallery-stories">
            {projects.map((item, index) => (
              <div className="gallery-story" key={item.id} data-active={selected === index} inert={selected !== index} aria-hidden={selected !== index}>
                <h3 id={selected === index ? "gallery-title" : undefined}>{item.name}</h3>
                <p className="gallery-tagline">{item.tagline}</p>
                <ProjectDetails project={item} />
              </div>
            ))}
          </div>
        </div>
      </article>
      <p className="sr-only" role="status" aria-atomic="true">Project {selected + 1} of {projects.length}: {project.name}</p>
    </div>
  );
}

function ProjectIndex() {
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
    const x = Math.max(12, flip ? event.clientX - 28 - PEEK_WIDTH : event.clientX + 28);
    const y = Math.max(12, Math.min(event.clientY - 110, window.innerHeight - PEEK_WIDTH * 260 / 400 - 12));
    peek.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <div className="work-list" onPointerMove={follow}>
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
            <ProjectDetails project={project} />
          </div>
        </details>
      ))}
      <div className="peek figure" ref={peek} data-on={active ? "true" : "false"} aria-hidden="true">
        {active && <ProjectFigure key={active.id} id={active.id} number={numberOf(activeIndex)} caption={active.caption} />}
      </div>
    </div>
  );
}

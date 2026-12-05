"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "../lib/projects.mjs";
import ProjectFigure from "./figures";

const featured = ["identify", "echo", "airdash", "rain"].map(id => projects.find(project => project.id === id));

export default function ProjectGallery() {
  const dialog = useRef(null);
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (active && !dialog.current.open) dialog.current.showModal();
  }, [active]);
  const close = () => { dialog.current.close(); };

  return <>
    <div className="project-grid">
      {featured.map((project, index) => <button className={`project-card project-${project.id}`} type="button" key={project.id} onClick={() => setActive(project)} aria-label={`Explore ${project.name}`}>
        <div className="project-art">
          <div className="art-top mono"><span>{project.kind}</span><span className="open-mark">Explore project</span></div>
          <div className="art-figure"><ProjectFigure id={project.id} number={String(index + 1).padStart(2, "0")} caption={project.caption} /></div>
          <span className="art-word" aria-hidden="true">{project.id === "identify" ? "Identity." : project.id === "echo" ? "Clarity." : project.id === "airdash" ? "Play." : "Outlook."}</span>
          <span className="art-bottom mono">{project.caption}</span>
        </div>
        <div className="project-card-info"><h3>{project.name}</h3><p>{project.tagline}</p><span className="card-symbol" aria-hidden="true">+</span></div>
      </button>)}
    </div>
    <div className="more-work"><span className="mono">Also in the fieldbook</span>{projects.filter(p => ["calm", "krakens"].includes(p.id)).map(project => <details key={project.id}><summary><h3>{project.name}</h3><span>{project.kind}</span><span aria-hidden="true">+</span></summary><div className="archive-body"><p>{project.description}</p><a className="text-link" href={project.links[0].href} target="_blank" rel="noopener noreferrer">View repository</a></div></details>)}</div>
    <dialog className="project-dialog" ref={dialog} aria-labelledby="dialog-title" onClose={() => setActive(null)} onClick={event => { if (event.target === dialog.current) { const rect = dialog.current.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close(); } }}>
      {active && <><div className="dialog-top"><p className="mono">Project notes / {active.kind}</p><button className="close-dialog" type="button" onClick={close} autoFocus aria-label="Close project">Close <span aria-hidden="true">×</span></button></div><div className={`dialog-art project-${active.id}`}><ProjectFigure id={active.id} number="" caption={active.caption} /></div><div className="dialog-copy"><h2 id="dialog-title">{active.name}</h2><p className="dialog-tagline">{active.tagline}</p><p>{active.description}</p><ul className="chips">{active.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>{active.credit && <p className="credit">{active.credit}</p>}<a className="solid-link" href={active.links[0].href} target="_blank" rel="noopener noreferrer">Explore the repository</a></div></>}
    </dialog>
  </>;
}

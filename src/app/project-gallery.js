"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  { id: "echo", name: "EchoBI", category: "APPLIED AI / DATA", subtitle: "Making data speak human.", description: "A collaborative business intelligence project that turns spreadsheets into recommended charts, written insights and natural-language conversations. XGBoost recommends a visualization; a locally hosted language model helps explain the data.", stack: ["Python", "Streamlit", "XGBoost", "Local LLM"], credit: "Built with Vidhusankar CH, Nayif Nazar and Manu Mathew.", repo: "https://github.com/thomaspaulcj/EchoBI" },
  { id: "identify", name: "Identify.AI", category: "GENERATIVE AI / COMPUTER VISION", subtitle: "From a description to a face.", description: "A generative AI project exploring how a written description can become a facial sketch. Built with Stable Diffusion, a Flask API and a React frontend. The project placed first at the EmergeX Project Expo, VISAT Dhruva ’25.", stack: ["Stable Diffusion", "Flask", "React"], credit: "Project details and recognition documented on my GitHub profile.", repo: "https://github.com/thomaspaulcj/Identify.ai" },
  { id: "calm", name: "Calm.ai", category: "WEB / HACKATHON BUILD", subtitle: "A little room to breathe.", description: "An experimental wellness companion exploring conversational AI, journaling and mood-based recommendations. Built as a collaborative hackathon project in 2025, with React and TypeScript.", stack: ["React", "TypeScript", "Tailwind CSS"], credit: "Built with Vidhusankar CH, Manu Mathew and Nayif Nazar. Educational prototype, not clinical care.", repo: "https://github.com/thomaspaulcj/Calm.ai---Your-Mindful-Companion" },
  { id: "rain", name: "Will it rain?", category: "WEB / NASA SPACE APPS", subtitle: "A forecast with a little feeling.", description: "A weather experience built for the NASA Space Apps Challenge 2025. The scene follows the forecast, while Gemini turns weather data into a practical suggestion.", stack: ["JavaScript", "Gemini", "Weather data"], credit: "NASA International Space Apps Challenge 2025 project.", repo: "https://github.com/thomaspaulcj/will-it-rain-on-my-parade-" },
];

function ProjectArt({ type }) {
  if (type === "echo") return <div className="project-art echo-art" aria-hidden="true"><div className="echo-brand">echo<span>bi</span><small>DATA. WITH A VOICE.</small></div><div className="chart-illustration"><div className="chart-toolbar"><span>From noise to insight</span><i>✳</i></div><div className="chart-bars">{[32,55,40,70,62,88,75,100,86].map((height, index) => <i key={index} style={{ height: height + "%" }}/>)}</div><div className="chart-line"/><div className="chart-caption"><span>Patterns worth finding.</span><span>↗</span></div></div><span className="art-caption">PROJECT ILLUSTRATION</span></div>;
  if (type === "identify") return <div className="project-art identify-art" aria-hidden="true"><div className="scan-grid"/><div className="face-study"><svg viewBox="0 0 200 240" fill="none"><path d="M56 49Q100 1 145 49L156 107Q149 163 103 193Q58 167 45 109Z"/><path d="M57 87Q76 71 88 89M113 89Q132 70 146 88M101 90L91 126L109 128M75 148Q102 163 130 146M57 50Q101 71 145 49M65 173L60 213M139 175L145 214M59 211Q100 232 146 212"/><ellipse cx="77" cy="93" rx="6" ry="4"/><ellipse cx="128" cy="93" rx="6" ry="4"/><path className="face-guides" d="M25 90H175M25 147H175M100 15V226"/></svg><span className="scan-line"/></div><span className="identify-label">Words become<br/><em>possibilities.</em></span><span className="art-caption">PROJECT ILLUSTRATION</span></div>;
  if (type === "calm") return <div className="project-art calm-art" aria-hidden="true"><span className="calm-brand">calm<span>·</span>ai</span><div className="breathing-orb"><i/><i/><i/></div><p>A moment,<br/><em>just for you.</em></p><span className="art-caption">PROJECT ILLUSTRATION</span></div>;
  return <div className="project-art rain-art" aria-hidden="true"><span className="weather-label">A DIFFERENT KIND OF FORECAST</span><div className="weather-sun"/><div className="weather-cloud cloud-one"/><div className="weather-cloud cloud-two"/><div className="rain-drops">{[0,1,2,3,4,5,6].map(i=><i key={i} style={{"--i":i}}/>)}</div><p>Whatever<br/><em>the weather.</em></p><span className="art-caption">PROJECT ILLUSTRATION</span></div>;
}

export default function ProjectGallery() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");
  const dialogRef = useRef(null);
  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, [selected]);

  return <>
    <div className="project-filters" role="group" aria-label="Filter projects">{["All", "Applied AI", "Web"].map(item=><button type="button" key={item} aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}<span>{item==="All" ? "04" : "02"}</span></button>)}</div>
    <div className="project-grid">{projects.filter(project=>filter==="All" || (filter==="Applied AI" ? ["echo","identify"].includes(project.id) : ["calm","rain"].includes(project.id))).map(project=><button type="button" className={"project-card " + project.id} key={project.id} onClick={()=>setSelected(project)} aria-haspopup="dialog" aria-label={"Explore " + project.name}><ProjectArt type={project.id}/><div className="project-meta"><div><p>{project.category}</p><h3>{project.name}</h3><span>{project.subtitle}</span></div><span className="project-open" aria-hidden="true">+</span></div></button>)}</div>
    <dialog ref={dialogRef} className="project-dialog" aria-labelledby="dialog-title" onCancel={()=>setSelected(null)} onClick={event=>{if(event.target===event.currentTarget)setSelected(null);}} onClose={()=>setSelected(null)}>
      {selected && <div className="dialog-content"><div className="dialog-header"><span className="eyebrow">{selected.category}</span><button className="dialog-close" type="button" autoFocus onClick={()=>setSelected(null)} aria-label="Close project">×</button></div><h2 id="dialog-title">{selected.name}</h2><p className="dialog-subtitle">{selected.subtitle}</p><p className="dialog-description">{selected.description}</p><div className="dialog-stack">{selected.stack.map(tool=><span key={tool}>{tool}</span>)}</div><p className="project-credit">{selected.credit}</p><a className="pill-button" href={selected.repo} target="_blank" rel="noopener noreferrer">View repository <span className="button-plus" aria-hidden="true">+</span></a></div>}
    </dialog>
  </>;
}

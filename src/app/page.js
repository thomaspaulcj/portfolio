import Image from "next/image";
import Backdrop from "./backdrop";
import HeroTitle from "./hero-title";
import LocalTime from "./local-time";
import WorkIndex from "./work-index";
import { projects } from "../lib/projects.mjs";

const layers = [
  { name: "Interface", tools: "React · Next.js · TypeScript · Tailwind CSS" },
  { name: "Services", tools: "Node.js · Express · Flask" },
  { name: "Data", tools: "PostgreSQL · TypeORM" },
  { name: "Intelligence", tools: "Python · OpenCV · LLMs · Stable Diffusion" },
];

const recognition = [
  { year: "2026", title: "Published on IEEE Xplore", detail: "Identify.ai: AI-Assisted Caricature Designing for Suspect Identification · ICEI 2026, Pune" },
  { year: "2025", title: "1st place, Python Programming", detail: "SAEINDIA Student Convention · SRM University, Chennai" },
  { year: "2025", title: "1st place, EmergeX Project Expo", detail: "Identify.AI · VISAT Dhruva ’25" },
  { year: "2025", title: "Galactic Problem Solver", detail: "NASA International Space Apps Challenge" },
  { year: "2024", title: "1st place, BLITZKREIG Hackathon", detail: "Sacred Heart College, Kochi" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Backdrop />
      <div className="progress" aria-hidden="true" />

      <header className="site-header">
        <a className="brand pill" href="#top">Thomas Paul CJ</a>
        <nav className="pill" aria-label="Main navigation">
          <a href="#now">Now</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="clock pill">Kochi <LocalTime /></p>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <p className="hero-kicker mono">Thomas Paul CJ <span aria-hidden="true">/</span> Kochi, India</p>
          <HeroTitle />
          <div className="hero-foot">
            <p className="hero-serif">building web products and applied AI, end to end.</p>
            <p className="hero-intro">I’m a software engineer at PriceSenz. I build web applications from the interface down to the database, and bring in AI where it earns its place.</p>
            <a className="now-chip pill mono" href="#now"><span className="dot" aria-hidden="true" /> Now: PriceSenz <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="section" id="now" aria-labelledby="now-title">
          <p className="label mono reveal"><span>01</span> Now</p>
          <div className="now-grid">
            <div className="now-copy reveal">
              <h2 id="now-title">Software Engineer at <a href="https://www.pricesenz.com/" target="_blank" rel="noopener noreferrer"><em>PriceSenz</em></a></h2>
              <dl className="facts mono">
                <div><dt>Role</dt><dd>Full stack, full-time</dd></div>
                <div><dt>Since</dt><dd>June 2026</dd></div>
                <div><dt>Where</dt><dd>Kochi, Kerala</dd></div>
              </dl>
              <p>Day to day I build web applications and the backend services behind them: React and Next.js on the front, Node.js and Express in the middle, PostgreSQL with TypeORM underneath.</p>
            </div>
            <div className="stack-wrap reveal">
              <div className="stack" aria-hidden="true">
                {layers.toReversed().map((layer, index) => <div className="plate" key={layer.name} style={{ "--i": index }}><span>{layer.name}</span></div>)}
              </div>
              <ol className="layers">
                {layers.map((layer) => <li key={layer.name}><span className="layer-name mono">{layer.name}</span><span>{layer.tools}</span></li>)}
              </ol>
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <p className="label mono reveal"><span>02</span> Work</p>
          <div className="work-head reveal">
            <h2 id="work-title">Selected <em>work</em> <sup className="mono">({String(projects.length).padStart(2, "0")})</sup></h2>
            <p>From an idea to something you can use. A collection of web products, applied AI and experiments.</p>
          </div>
          <WorkIndex />
        </section>

        <section className="section" id="about" aria-labelledby="about-title">
          <p className="label mono reveal"><span>03</span> About</p>
          <div className="about-grid">
            <div className="portrait reveal"><Image src="/profile.png" alt="Thomas Paul CJ" fill sizes="(max-width: 860px) 90vw, 32vw" /></div>
            <div className="about-copy reveal">
              <h2 id="about-title">Engineer first, <em>curious always.</em></h2>
              <p>I’m Thomas Paul CJ, a full stack developer from Kerala, India. My work runs the whole way through a product: the screen someone uses, the API behind it and the database underneath.</p>
              <p>I studied Artificial Intelligence and Data Science at SJCET Palai and graduated in 2026. That is where the other half of my work comes from: computer vision, generative models and tools that explain data in plain language.</p>
              <a className="text-link" href="https://www.linkedin.com/in/thomaspaulcj/" target="_blank" rel="noopener noreferrer">More on LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="recognition-title">
          <p className="label mono reveal"><span>04</span> Recognition</p>
          <h2 className="reveal" id="recognition-title">Along <em>the way</em></h2>
          <ol className="honours">
            {recognition.map((item) => <li className="reveal" key={item.title}><span className="mono">{item.year}</span><span className="honour-title">{item.title}</span><span className="honour-detail">{item.detail}</span></li>)}
          </ol>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <p className="label mono reveal"><span>05</span> Contact</p>
          <h2 className="reveal" id="contact-title">Let’s build<br />something.</h2>
          <a className="mail reveal" href="mailto:thomaspaulcj921@gmail.com">thomaspaulcj921@gmail.com <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer mono">
        <span>© Thomas Paul CJ</span>
        <span>Kochi <LocalTime /></span>
        <a href="https://github.com/thomaspaulcj" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/thomaspaulcj/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}

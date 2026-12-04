import Image from "next/image";
import Sculpture from "./sculpture";
import ProjectGallery from "./project-gallery";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Thomas Paul CJ home">thomas<span>®</span></a>
        <span className="header-caption">SOFTWARE ENGINEER & CREATIVE EXPLORER</span>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a className="nav-contact" href="#contact">Let’s talk <span aria-hidden="true">●</span></a></nav>
      </header>
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-kicker"><span>THOMAS PAUL CJ</span><span>BASED IN KERALA, INDIA</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="small-cross" aria-hidden="true">✳</span> A MIND AT PLAY. A BUILDER AT HEART.</p>
              <h1>Curiosity,<br/>in <em>code.</em></h1>
              <p className="hero-description">I turn interesting problems into<br/>web experiences and applied AI.</p>
              <a className="pill-button" href="#work">Explore my work <span className="button-plus" aria-hidden="true">+</span></a>
            </div>
            <Sculpture />
          </div>
          <div className="hero-bottom"><p><span className="status-dot" aria-hidden="true"/> CURRENTLY BUILDING AT <strong>PRICESENZ</strong></p><p>WEB ENGINEERING <span>/</span> APPLIED AI <span>/</span> EXPERIMENTS</p></div>
        </section>

        <section className="work-section section-pad" id="work" aria-labelledby="work-title">
          <div className="section-heading"><div><p className="eyebrow muted">A FEW THINGS I’VE BUILT</p><h2 id="work-title">From <em>what if</em><br/>to here it is.</h2></div><p className="section-intro">An assortment of web products,<br/>AI experiments and collaborative builds.<br/><span>Open a project to look closer.</span></p></div>
          <ProjectGallery />
          <a className="archive-link" href="https://github.com/thomaspaulcj" target="_blank" rel="noopener noreferrer"><span>There’s more on the workbench.</span><span>Explore GitHub <b aria-hidden="true">+</b></span></a>
        </section>

        <section className="about-section section-pad" id="about" aria-labelledby="about-title">
          <div className="about-photo">
            <div className="photo-frame"><Image src="/profile.png" alt="Thomas Paul CJ" fill sizes="(max-width: 760px) 90vw, 38vw"/><span className="photo-sticker">HELLO<br/><em>there.</em></span></div>
            <div className="photo-caption"><span>THE PERSON BEHIND THE PIXELS</span><span>THOMAS / CJ</span></div>
          </div>
          <div className="about-copy"><p className="eyebrow muted">A LITTLE CONTEXT</p><h2 id="about-title">Engineer by work.<br/><em>Curious by default.</em></h2><p>I’m Thomas Paul CJ, a software engineer at PriceSenz. I build web applications and backend services with React, Next.js, Node.js and PostgreSQL.</p><p>My background is in Artificial Intelligence & Data Science at SJCET Palai. Away from the day-to-day, I explore computer vision, generative AI and tools that make complex data a little more human.</p><div className="toolbox"><span className="eyebrow">ON MY WORKBENCH</span><div>{["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Python", "OpenCV", "LLMs"].map(tool => <span key={tool}>{tool}</span>)}</div></div><a className="underlined-link" href="https://www.linkedin.com/in/thomaspaulcj/" target="_blank" rel="noopener noreferrer">More about my journey</a></div>
        </section>

        <section className="recognition section-pad" aria-labelledby="recognition-title"><div><p className="eyebrow muted">ALONG THE WAY</p><h2 id="recognition-title">Small moments.<br/><em>Big motivation.</em></h2></div><div className="recognition-list"><div><span className="recognition-place">1st</span><p>EmergeX Project Expo<span>Identify.AI · VISAT Dhruva ’25</span></p><span>2025</span></div><div><span className="recognition-place">1st</span><p>Python Programming<span>SAEINDIA Student Convention</span></p><span>2025</span></div><div><span className="recognition-place">1st</span><p>BLITZKREIG Hackathon<span>Sacred Heart College, Kochi</span></p><span>2024</span></div></div></section>

        <section className="contact-section section-pad" id="contact"><div className="contact-top"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><span aria-hidden="true">✳</span></div><h2>Let’s make<br/><em>something click.</em></h2><a className="email-link" href="mailto:thomaspaulcj921@gmail.com">thomaspaulcj921@gmail.com</a><div className="contact-links"><a href="https://github.com/thomaspaulcj" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/thomaspaulcj/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="#top">Back to top</a></div></section>
      </main>
      <footer className="site-footer"><span>© THOMAS PAUL CJ</span><span>BUILT WITH CURIOSITY. AND NEXT.JS.</span><span>KERALA, INDIA</span></footer>
    </>
  );
}

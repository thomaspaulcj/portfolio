import Image from "next/image";

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="#top" aria-label="Thomas Paul CJ home">T<span>.</span>PCJ</a>
        <div className="header-note">PERSONAL PORTFOLIO <span>✳</span> THOMAS PAUL CJ</div>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#connect">Connect</a></nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-top"><span>DESIGN <i>✳</i> CODE <i>✳</i> CURIOSITY</span><span>SCROLL TO EXPLORE ↓</span></div>
        <div className="hero-title"><p>HELLO, I’M THOMAS PAUL CJ</p><h1>MAKING<br/><em>ideas</em> <span>MOVE.</span></h1></div>
        <div className="hero-bottom"><p>A personal space for creative thinking,<br/>digital experiments and things in progress.</p><a href="#about" className="circle" aria-label="Explore about section">↘</a></div>
        <span className="hero-mark" aria-hidden="true">✳</span>
      </section>

      <div className="ticker" aria-hidden="true"><div>THINK CURIOUSLY <span>✳</span> BUILD INTENTIONALLY <span>✳</span> KEEP EXPLORING <span>✳</span> THINK CURIOUSLY <span>✳</span> BUILD INTENTIONALLY <span>✳</span></div></div>

      <section className="about" id="about">
        <div className="section-label"><span>THE PERSON BEHIND THE SCREEN</span><span>✳</span></div>
        <div className="about-grid"><div className="portrait"><Image src="/portrait.jpg" alt="Thomas Paul CJ" fill sizes="(max-width: 800px) 90vw, 40vw"/><span className="portrait-caption">THOMAS PAUL CJ <span>✳</span></span></div><div className="about-copy"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Curiosity is<br/><em>the starting point.</em></h2><p className="description">I’m Thomas, a developer exploring how ideas take shape on the web. This is my corner of the internet—a place to experiment, create and share what I’m building.</p><a className="text-link" href="https://github.com/thomaspaulcj">EXPLORE MY GITHUB <span>↗</span></a></div></div>
      </section>

      <section className="connect" id="connect"><div className="section-label"><span>WHAT’S NEXT?</span><span>✳</span></div><div className="connect-content"><p className="eyebrow">THANKS FOR STOPPING BY</p><h2>Good ideas<br/><em>start somewhere.</em></h2><p>Follow along as this space evolves.</p><a className="button" href="https://github.com/thomaspaulcj">FIND ME ON GITHUB <span>↗</span></a></div></section>
      <footer><a className="brand" href="#top">T<span>.</span>PCJ</a><span>© THOMAS PAUL CJ</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}

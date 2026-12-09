import { intro } from "@/content/site";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Lab } from "@/components/Lab";
import { MotionRoot } from "@/components/MotionRoot";
import { Nav } from "@/components/Nav";
import { Showreel } from "@/components/Showreel";
import { Split } from "@/components/Split";
import { Wordmark } from "@/components/Wordmark";
import { WorkList } from "@/components/WorkList";

export default function Home() {
  return (
    <>
      <MotionRoot />
      <div className="theme-bg" aria-hidden="true" />
      <main id="top">
        <header className="hero wrap">
          <Nav />
          <h1 className="sr-only">Saeed Khanqeshlaqi — designer, art director &amp; DJ</h1>
          <div className="hero-mark">
            <Wordmark />
            <span className="hero-fa fa" aria-hidden="true" data-nav>
              سعید”
            </span>
          </div>
          <Showreel />
          <div className="intro">
            <div>
              <a className="li slash" href="#work">
                selected work ↘
              </a>
            </div>
            <Split as="p" text={intro} />
            <div className="meta">©2006—26</div>
          </div>
        </header>
        <WorkList />
        <About />
        <Experience />
        <Lab />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

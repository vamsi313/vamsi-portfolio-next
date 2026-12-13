import React, { useCallback, useEffect, useRef, useState } from "react";
import Header from "../components/Header.jsx";
import AboutSection from "./AboutSection.jsx";
import {
  Arrow,
  ExternalLink,
  Icon,
  SocialLinks,
} from "../components/Primitives.jsx";
import { profile } from "../data.js";
import WelcomeIntro, { INTRO_SESSION_KEY } from "./WelcomeIntro.jsx";
import HeroVisual from "./HeroVisual.jsx";
import ProjectExplorer from "./ProjectExplorer.jsx";
import SkillConstellation from "./SkillConstellation.jsx";
import CreativeStudio from "./CreativeStudio.jsx";
import { Contact, Education } from "./DetailsAndContact.jsx";
import Footer from "./PortfolioFooter.jsx";
import useCinematicScroll from "./useCinematicScroll.js";

function initialMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return false;
  try {
    const preference = localStorage.getItem("vamsi-motion");
    return preference ? preference === "on" : true;
  } catch {
    return true;
  }
}
function shouldShowIntro() {
  if (!initialMotion()) return false;
  try {
    return (
      new URLSearchParams(location.search).get("intro") === "1" ||
      (!location.hash && !sessionStorage.getItem(INTRO_SESSION_KEY))
    );
  } catch {
    return false;
  }
}

function CosmicHero({ motion }) {
  return (
    <section id="home" className="cosmic-hero" aria-labelledby="hero-name">
      <div className="hero-coordinate-grid" aria-hidden="true" />
      <div className="universe-frame">
        <HeroVisual motion={motion} />
      </div>
      <div className="hero-vignette" aria-hidden="true" />
      <div className="cosmic-container hero-content-v3">
        <div className="hero-overline">
          <span>
            <i /> DEVELOPER. BUILDER. ALWAYS CURIOUS.
          </span>
          <span>BASED IN INDIA / LOOKING FORWARD ↗</span>
        </div>
        <div className="hero-name-block">
          <p className="hero-hello">Welcome. I'm</p>
          <h1 className="hero-name" id="hero-name" tabIndex="-1">
            <span className="hero-name-line">
              <span>VAMSI</span>
            </span>
            <span className="hero-name-line cosmic-name">
              <span>
                KRISHNA
                <span className="name-asterisk" aria-hidden="true">
                  ✳
                </span>
              </span>
            </span>
          </h1>
          <div className="hero-role">
            <span>GAJJELA</span>
            <i />
            <span>FULL-STACK DEVELOPMENT × VISUAL STORYTELLING</span>
          </div>
          <p className="hero-intro-copy">
            I turn complex problems into useful digital experiences.
            <br />
            Built with curiosity. Connected to real people.
          </p>
          <div className="hero-intro-actions">
            <a href="#work" className="cosmic-button primary">
              Enter my work <Arrow diagonal />
            </a>
            <ExternalLink href={profile.resume} className="cosmic-button ghost">
              View résumé <Icon name="fas fa-arrow-down" />
            </ExternalLink>
          </div>
        </div>
        <div className="hero-id-card">
          <span className="id-photo">
            <img
              src="/assets/portrait-original.webp"
              alt=""
              width="1254"
              height="1254"
            />
          </span>
          <div>
            <strong>Developer. Editor. Animator.</strong>
            <span>Computer Science · KL University</span>
          </div>
          <span className="id-orbit-dot" />
        </div>
        <div className="hero-scene-caption">
          <span className="scene-cross">+</span>
          <span>
            MOVE YOUR CURSOR.
            <br />
            <b>CHANGE THE PERSPECTIVE.</b>
          </span>
        </div>
        <div className="hero-baseline">
          <a href="#work">
            <span className="scroll-wheel">
              <i />
            </span>
            SCROLL INTO MY WORLD
          </a>
          <span>IDEAS → SYSTEMS → EXPERIENCES</span>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}

function CountStat({
  value,
  decimals = 0,
  suffix = "",
  label,
  detail,
  motion,
}) {
  const ref = useRef(null),
    [display, setDisplay] = useState(value);
  useEffect(() => {
    if (
      !motion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start;
        const tick = (now) => {
          if (start === undefined) start = now;
          const progress = Math.min((now - start) / 1400, 1);
          setDisplay(value * (1 - Math.pow(1 - progress, 4)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.7 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, motion]);
  return (
    <div className="cosmic-stat" ref={ref}>
      <strong>
        {display.toFixed(decimals)}
        <span>{suffix}</span>
      </strong>
      <span>{label}</span>
      <p>{detail}</p>
    </div>
  );
}
function Evidence({ motion }) {
  return (
    <section
      className="evidence-strip"
      aria-label="A few things behind the work"
    >
      <div className="cosmic-container">
        <CountStat
          motion={motion}
          value={9.67}
          decimals={2}
          label="CGPA / 10"
          detail="KL University"
        />
        <CountStat
          motion={motion}
          value={500}
          suffix="+"
          label="PROBLEMS SOLVED"
          detail="LeetCode practice"
        />
        <CountStat
          motion={motion}
          value={7}
          label="PROJECT EXPLORATIONS"
          detail="Different problems. Useful systems."
        />
        <CountStat
          motion={motion}
          value={3}
          label="CERTIFICATIONS"
          detail="Cloud, AI & developer tools"
        />
        <CountStat
          motion={motion}
          value={5}
          suffix="K+"
          label="CONTENT CREATOR"
          detail="Instagram followers · @stories_by_bobby"
        />
      </div>
    </section>
  );
}

function Marquee() {
  const words = [
    "JAVA",
    "REACT",
    "CURIOSITY",
    "SPRING BOOT",
    "COMMUNITY",
    "AI & DATA",
    "BUILD. REFINE. REPEAT.",
  ];
  return (
    <div className="cosmic-marquee" aria-hidden="true">
      <div>
        {[0, 1].map((copy) => (
          <span className="marquee-group" key={copy}>
            {words.map((word) => (
              <span key={word}>
                {word}
                <b>✦</b>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function CosmicPortfolio() {
  const [introDuration, setIntroDuration] = useState(null);
  const [motion, setMotion] = useState(initialMotion),
    [intro, setIntro] = useState(shouldShowIntro),
    [activeProject, setActiveProject] = useState("iq-plus-plus");
  const mainRef = useRef(null);
  useCinematicScroll(motion, intro);
  const finishIntro = useCallback((result) => {
    if (result?.elapsedMs) setIntroDuration(result.elapsedMs);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "seen");
    } catch {}
    setIntro(false);
    if (new URLSearchParams(location.search).has("intro")) {
      const url = new URL(location.href);
      url.searchParams.delete("intro");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    requestAnimationFrame(() =>
      document.getElementById("hero-name")?.focus({ preventScroll: true }),
    );
  }, []);
  const replay = () => {
    if (!motion) setMotion(true);
    history.replaceState(
      null,
      "",
      location.pathname + location.search + "#home",
    );
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntro(true);
  };
  const toggleMotion = () => setMotion((value) => !value);
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
    try {
      localStorage.setItem("vamsi-motion", motion ? "on" : "off");
    } catch {}
    return () => {
      delete document.documentElement.dataset.motion;
    };
  }, [motion]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = (event) => {
      if (event.matches) {
        setMotion(false);
        setIntro(false);
      }
    };
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    let scheduled = false;
    const update = () => {
      const height = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty(
        "--reading-progress",
        height > 0 ? Math.max(0, Math.min(1, scrollY / height)) : 0,
      );
      scheduled = false;
    };
    const scroll = () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(update);
      }
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", scroll, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    let cancelled = false;
    const hash = location.hash;
    const restore = () =>
      document.fonts.ready.then(() => {
        if (!cancelled && hash && hash === location.hash)
          requestAnimationFrame(() =>
            document
              .getElementById(hash.slice(1))
              ?.scrollIntoView({ behavior: "instant" }),
          );
      });
    if (document.readyState === "complete") restore();
    else window.addEventListener("load", restore, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", restore);
    };
  }, []);
  return (
    <>
      {intro && <WelcomeIntro onComplete={finishIntro} />}
      <div
        className="cosmic-site"
        data-last-intro-ms={introDuration}
        ref={mainRef}
        inert={intro ? true : undefined}
        aria-hidden={intro ? true : undefined}
      >
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header
          onReplay={replay}
          motion={motion}
          onToggleMotion={toggleMotion}
        />
        <main id="main">
          <CosmicHero motion={motion && !intro} />
          <Evidence motion={motion} />
          <ProjectExplorer
            activeId={activeProject}
            onSelect={setActiveProject}
          />
          <AboutSection />
          <Marquee />
          <SkillConstellation />
          <CreativeStudio />
          <Education />
          <Contact />
        </main>
        <Footer
          onReplay={replay}
          motion={motion}
          onToggleMotion={toggleMotion}
        />
      </div>
    </>
  );
}

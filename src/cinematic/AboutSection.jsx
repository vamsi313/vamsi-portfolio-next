import React, { useRef, useState } from "react";
import { Arrow, ExternalLink, Icon } from "../components/Primitives.jsx";
import { profile } from "../data.js";

const identities = {
  developer: {
    word: "BUILD",
    caption: "From a real problem to a working system.",
    detail: "BACKEND LOGIC. THOUGHTFUL INTERFACES. INTELLIGENT WORKFLOWS.",
    tags: ["Java / Spring Boot", "React", "AI / ML / Agents"],
  },
  creator: {
    word: "CREATE",
    caption: "From a passing thought to a story that stays.",
    detail: "PACING. PERSPECTIVE. A LITTLE IMAGINATION.",
    tags: ["Video editing", "2D & 3D animation", "Visual storytelling"],
  },
};

function CreatorPortal() {
  return (
    <ExternalLink
      className="identity-instagram-portal"
      href="https://www.instagram.com/stories_by_bobby/"
      aria-label="Open stories_by_bobby on Instagram"
    >
      <span className="identity-portal-visual">
        <span className="identity-portal-aura" aria-hidden="true" />
        <span
          className="identity-portal-orbit portal-orbit-outer"
          aria-hidden="true"
        >
          <i />
          <i />
        </span>
        <span
          className="identity-portal-orbit portal-orbit-inner"
          aria-hidden="true"
        >
          <i />
        </span>
        <span className="identity-portal-logo">
          <img
            src="/assets/stories-by-bobby-profile.png"
            alt="Stories by Bobby — Vamsi's creative page"
            width="786"
            height="822"
          />
        </span>
        <span className="identity-portal-badge" aria-hidden="true">
          <Icon name="fab fa-instagram" />
        </span>
      </span>
      <span className="identity-portal-action">
        Open Instagram <Arrow diagonal />
      </span>
      <span className="identity-portal-handle">
        @stories_by_bobby <b>·</b> 5K+ followers
      </span>
    </ExternalLink>
  );
}

function IdentityCanvas() {
  const [mode, setMode] = useState("developer");
  const ref = useRef(null);
  const identity = identities[mode];
  function follow(event) {
    if (
      event.pointerType !== "mouse" ||
      document.documentElement.dataset.motion === "off"
    )
      return;
    const box = event.currentTarget.getBoundingClientRect();
    ref.current.style.setProperty(
      "--identity-x",
      `${event.clientX - box.left}px`,
    );
    ref.current.style.setProperty(
      "--identity-y",
      `${event.clientY - box.top}px`,
    );
  }
  return (
    <div
      className={`identity-canvas identity-${mode}`}
      ref={ref}
      onPointerMove={follow}
    >
      <div className="identity-canvas-grid" aria-hidden="true" />
      <div className="identity-pointer-light" aria-hidden="true" />
      <div className="identity-topbar">
        <span>
          <i /> VAMSI / A WORK IN PROGRESS
        </span>
        <span>01 — ∞</span>
      </div>
      <div
        className="identity-mode-switch"
        role="group"
        aria-label="Explore my developer and creator sides"
      >
        <button
          className={mode === "developer" ? "active" : ""}
          aria-pressed={mode === "developer"}
          onClick={() => setMode("developer")}
        >
          <Icon name="fas fa-code" /> The developer <Arrow diagonal />
        </button>
        <button
          className={mode === "creator" ? "active" : ""}
          aria-pressed={mode === "creator"}
          onClick={() => setMode("creator")}
        >
          <Icon name="fas fa-clapperboard" /> The creator <Arrow diagonal />
        </button>
      </div>
      <div
        className="identity-artwork"
        aria-hidden={mode === "developer" ? true : undefined}
        key={mode}
      >
        {mode === "developer" ? (
          <>
            <svg className="identity-circuit" viewBox="0 0 420 270">
              <g>
                <path d="M-20 70H100L135 105H195M-10 200H82L122 160H200M440 65H320L280 105H225M440 205H340L294 160H220M210 -10V70M210 260V185" />
                <path
                  className="identity-data-stream"
                  d="M-20 70H100L135 105H195M440 205H340L294 160H220M210 -10V70"
                />
              </g>
              <g>
                {[
                  [100, 70],
                  [82, 200],
                  [320, 65],
                  [340, 205],
                  [210, 40],
                  [210, 220],
                ].map(([x, y], index) => (
                  <circle key={index} cx={x} cy={y} r="3" />
                ))}
              </g>
            </svg>
            <div className="identity-bracket bracket-left">&#123;</div>
            <div className="identity-bracket bracket-right">&#125;</div>
            <div className="identity-code-lines">
              <i />
              <i />
              <i />
            </div>
          </>
        ) : (
          <CreatorPortal />
        )}
        {mode === "developer" && (
          <>
            <span className="identity-giant-word">
              {identity.word}
              <span>.</span>
            </span>
            <span className="identity-art-caption">{identity.detail}</span>
          </>
        )}
      </div>
      <div className="identity-caption" role="status">
        <p>{identity.caption}</p>
        <div>
          {identity.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="identity-signature">
        <span className="identity-monogram">
          vk<span>.</span>
        </span>
        <div>
          <strong>Vamsi Krishna Gajjela</strong>
          <span>Curious by default. Building by choice.</span>
        </div>
        <span className="identity-signature-star">✦</span>
      </div>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section
      className="story-sector about-sector-v4"
      id="about"
      aria-labelledby="story-title"
    >
      <div className="cosmic-container">
        <div className="sector-heading" data-cinema-reveal>
          <span className="section-eyebrow">
            <b>02</b> WHO AM I / BEYOND THE INTRODUCTION
          </span>
          <div>
            <h2 id="story-title">
              I think in systems.
              <br />
              <span>I find stories everywhere.</span>
            </h2>
            <p>
              Computer science on one side.
              <br />A creative streak on the other.
            </p>
          </div>
        </div>
        <div className="about-composition">
          <div className="about-visual-column" data-cinema-reveal>
            <IdentityCanvas />
          </div>
          <div className="about-narrative" data-cinema-reveal>
            <span className="about-small-heading">
              A DEVELOPER'S MIND. A CREATOR'S EYE.
            </span>
            <h3>
              Different ways to create.
              <br />
              The same curiosity.
            </h3>
            <p className="about-bio-primary">
              I'm a Computer Science and Engineering undergraduate at KL
              University, with a strong foundation in{" "}
              <strong>Java backend development, Spring Boot, and React.</strong>
            </p>
            <p>
              My skills extend to AI and machine learning, generative AI, large
              language models (LLMs), and agentic AI—connecting intelligent
              agents, tools, and workflows to build useful applications.
            </p>
            <p>
              Outside software, I work with video editing and 2D and 3D
              animation. I share that creative side with a community of{" "}
              <strong>5K+ followers</strong> on{" "}
              <ExternalLink href="https://www.instagram.com/stories_by_bobby/">
                @stories_by_bobby <Arrow diagonal />
              </ExternalLink>
            </p>
            <div className="about-personal-notes">
              <span>
                <i>01</i>Understand the problem.
              </span>
              <span>
                <i>02</i>Build with intention.
              </span>
              <span>
                <i>03</i>Keep making it better.
              </span>
            </div>
            <div className="about-profile-baseline">
              <span>
                <Icon name="fas fa-graduation-cap" /> KL University · CSE ·
                Class of 2028
              </span>
              <a href={profile.resume} download="Vamsi-Krishna-Resume.pdf">
                My résumé <Icon name="fas fa-arrow-down" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

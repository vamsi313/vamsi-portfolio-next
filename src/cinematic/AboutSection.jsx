import React, { useRef } from "react";
import { Arrow, ExternalLink, Icon } from "../components/Primitives.jsx";
import { profile } from "../data.js";
import developerAtComputer from "../assets/developer-at-computer.png";

const developerIdentity = {
  caption: "From a real problem to a working system.",
  tags: ["Java / Spring Boot", "React", "AI / ML / Agents"],
};

function IdentityCanvas() {
  const ref = useRef(null);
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
      className="identity-canvas identity-developer"
      ref={ref}
      onPointerMove={follow}
    >
      <div className="identity-canvas-grid" aria-hidden="true" />
      <div className="identity-pointer-light" aria-hidden="true" />
      <div className="identity-topbar">
        <span>
          <i /> VAMSI / BUILT WITH INTENTION
        </span>
        <span>01 — ∞</span>
      </div>
      <div className="identity-developer-heading">
        <Icon name="fas fa-code" /> The developer
      </div>
      <div className="identity-artwork">
        <div className="identity-developer-scene">
          <span className="identity-developer-glow" aria-hidden="true" />
          <img
            src={developerAtComputer}
            alt="Developer working at a desk with two code monitors"
            width="605"
            height="536"
            decoding="async"
          />
        </div>
      </div>
      <div className="identity-caption">
        <p>{developerIdentity.caption}</p>
        <div>
          {developerIdentity.tags.map((tag) => (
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
              <span>I build with purpose.</span>
            </h2>
            <p>
              Turning complex problems into useful software with Java, Spring
              Boot, React, and AI.
            </p>
          </div>
        </div>
        <div className="about-composition">
          <div className="about-visual-column" data-cinema-reveal>
            <IdentityCanvas />
          </div>
          <div className="about-narrative" data-cinema-reveal>
            <span className="about-small-heading">
              SOFTWARE. SYSTEMS. CONTINUOUS LEARNING.
            </span>
            <h3>
              Strong foundations.
              <br />
              Practical solutions.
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
              <a href={profile.resume} download="Vamsi_Krishna_Resume.pdf">
                My résumé <Icon name="fas fa-arrow-down" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

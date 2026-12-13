import React, { useState } from "react";
import { Arrow, ExternalLink, Icon } from "../components/Primitives.jsx";

const disciplines = [
  {
    id: "edit",
    label: "Video editing",
    icon: "fas fa-film",
    title: "Find the rhythm. Make the cut.",
    copy: "Shaping footage into a story through pacing, composition, transitions and the moments that deserve to stay.",
  },
  {
    id: "motion",
    label: "2D animation",
    icon: "fas fa-bezier-curve",
    title: "Give an idea a little life.",
    copy: "Exploring movement through animated shapes, type and visual storytelling — where timing becomes part of the message.",
  },
  {
    id: "space",
    label: "3D animation",
    icon: "fas fa-cube",
    title: "Think beyond the flat screen.",
    copy: "Creating depth through form, space, lighting and motion. Another dimension for the same curiosity that drives my code.",
  },
];

export default function CreativeStudio() {
  const [active, setActive] = useState("edit");
  const item = disciplines.find((discipline) => discipline.id === active);
  return (
    <section
      className="creative-sector"
      id="creative"
      aria-labelledby="creative-title"
    >
      <div className="cosmic-container">
        <div className="sector-heading" data-cinema-reveal>
          <span className="section-eyebrow">
            <b>04</b> BEYOND THE CODE / CREATIVE PRACTICE
          </span>
          <div>
            <h2 id="creative-title">
              I build with logic.
              <br />
              <span>I tell stories with motion.</span>
            </h2>
            <p>
              Developer by curiosity. Creator by instinct.
              <br />A different canvas for the same imagination.
            </p>
          </div>
        </div>
        <div className="creative-studio-layout" data-cinema-reveal>
          <div className={`motion-playground creative-${active}`}>
            <div className="creative-window-top">
              <span>
                <i /> MOTION PLAYGROUND
              </span>
              <span>AN INTERACTIVE VISUAL STUDY</span>
            </div>
            <div className="creative-stage" aria-hidden="true">
              <div className="creative-safe-frame" />
              <span className="stage-coordinate top-left">FRAME / VK</span>
              <span className="stage-coordinate bottom-right">
                CREATE. FEEL. REPEAT.
              </span>
              {active === "edit" ? (
                <div className="editor-composition">
                  <div className="frame-slice slice-one" />
                  <div className="frame-slice slice-two" />
                  <div className="frame-slice slice-three" />
                  <strong>
                    MAKE
                    <br />
                    <span>IT FEEL.</span>
                  </strong>
                  <div className="editor-cross">+</div>
                </div>
              ) : active === "motion" ? (
                <div className="flat-composition">
                  <div className="flat-orbit" />
                  <div className="flat-disc" />
                  <div className="flat-square" />
                  <div className="flat-star">✳</div>
                  <strong>
                    IDEAS
                    <br />
                    <span>IN MOTION.</span>
                  </strong>
                </div>
              ) : (
                <div className="space-composition">
                  <div className="studio-cube">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="cube-shadow" />
                  <strong>
                    A NEW
                    <br />
                    <span>DIMENSION.</span>
                  </strong>
                </div>
              )}
            </div>
            <div className="creative-timeline" aria-hidden="true">
              <span>01</span>
              <div>
                <i />
                <i />
                <i />
                <i />
                <i />
                <b />
              </div>
              <span>∞</span>
            </div>
            <div
              className="creative-discipline-controls"
              role="group"
              aria-label="Explore creative disciplines"
            >
              {disciplines.map((discipline) => (
                <button
                  key={discipline.id}
                  aria-pressed={active === discipline.id}
                  className={active === discipline.id ? "active" : ""}
                  onClick={() => setActive(discipline.id)}
                >
                  <Icon name={discipline.icon} />
                  {discipline.label}
                </button>
              ))}
            </div>
            <div className="creative-caption" role="status">
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </div>
          </div>
          <div className="creator-profile">
            <div className="creator-brand-heading">
              <ExternalLink
                href="https://www.instagram.com/stories_by_bobby/"
                className="creator-avatar"
                aria-label="Visit stories_by_bobby on Instagram"
              >
                <img
                  src="/assets/stories-by-bobby-profile.png"
                  alt="stories_by_bobby profile artwork"
                  width="786"
                  height="822"
                  loading="lazy"
                />
              </ExternalLink>
              <span className="creator-kicker">
                <Icon name="fab fa-instagram" /> MY CREATIVE CORNER
              </span>
            </div>
            <div className="creator-handle">
              <span>stories</span>
              <span>
                _by_bobby<span className="creator-spark">✳</span>
              </span>
            </div>
            <p>
              Stories worth pausing for.
              <br />A space for my creative side, beyond the code editor.
            </p>
            <div className="creator-community">
              <strong>
                5K<span>+</span>
              </strong>
              <div>
                <span>FOLLOWERS ON INSTAGRAM</span>
                <p>
                  A growing community.
                  <br />
                  One story at a time.
                </p>
              </div>
            </div>
            <div className="creator-disciplines">
              <span>VIDEO EDITING</span>
              <span>2D ANIMATION</span>
              <span>3D ANIMATION</span>
            </div>
            <ExternalLink
              href="https://www.instagram.com/stories_by_bobby/"
              className="creative-instagram-link"
            >
              <span>
                <Icon name="fab fa-instagram" /> Visit @stories_by_bobby
              </span>
              <Arrow diagonal />
            </ExternalLink>
            <p className="creator-note">
              Explore my page for the actual creative work.
              <br />
              The motion playground is an interactive design study.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

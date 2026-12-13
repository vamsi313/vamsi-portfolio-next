import React, { useEffect, useRef, useState } from "react";
import { Arrow, ExternalLink, Icon } from "../components/Primitives.jsx";
import { profile } from "../data.js";

const networks = [
  {
    name: "GitHub",
    icon: "fab fa-github",
    href: profile.github,
    detail: "Projects & source code",
    color: "#d3ddf4",
    number: "01",
  },
  {
    name: "LinkedIn",
    icon: "fab fa-linkedin-in",
    href: profile.linkedin,
    detail: "Career & connections",
    color: "#73baff",
    number: "02",
  },
  {
    name: "LeetCode",
    icon: "leetcode",
    href: profile.leetcode,
    detail: "500+ problems solved",
    color: "#ffc47b",
    number: "03",
  },
  {
    name: "Instagram",
    icon: "fab fa-instagram",
    href: "https://www.instagram.com/stories_by_bobby/",
    detail: "@stories_by_bobby",
    color: "#eea4d4",
    number: "04",
  },
];

function NetworkIcon({ name }) {
  if (name !== "leetcode") return <Icon name={name} />;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

export default function PortfolioFooter({ onReplay, motion, onToggleMotion }) {
  const [time, setTime] = useState(() => new Date());
  const ref = useRef(null);
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  function follow(event) {
    if (!motion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    ref.current.style.setProperty(
      "--footer-x",
      `${event.clientX - box.left}px`,
    );
    ref.current.style.setProperty("--footer-y", `${event.clientY - box.top}px`);
  }
  return (
    <footer
      id="footer"
      className="cinematic-footer"
      ref={ref}
      onPointerMove={follow}
      aria-label="Vamsi Krishna — connect and explore"
    >
      <div className="footer-aurora" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="footer-pointer-glow" aria-hidden="true" />
      <div className="cosmic-container">
        <div className="footer-opening">
          <span>
            <i /> FIND ME BEYOND THIS PAGE
          </span>
          <span>DEVELOPER × CONTENT CREATOR</span>
        </div>
        <div className="footer-name-row">
          <a
            className="footer-full-name"
            href="#home"
            aria-label="Vamsi Krishna — back to top"
          >
            <span>Vamsi</span>
            <span>
              Krishna<span className="footer-name-dot">.</span>
            </span>
          </a>
          <a
            className="footer-top-orbit"
            href="#home"
            aria-label="Back to the beginning"
          >
            <Icon name="fas fa-arrow-up" />
            <span>BACK TO TOP</span>
          </a>
        </div>
        <div className="footer-network-grid" aria-label="Social profiles">
          {networks.map((network) => (
            <ExternalLink
              className="footer-network-card"
              key={network.name}
              href={network.href}
              style={{ "--network-color": network.color }}
              aria-label={`${network.name} — ${network.detail}`}
            >
              <span className="footer-card-shine" aria-hidden="true" />
              <div className="footer-network-top">
                <span className="footer-network-icon">
                  <NetworkIcon name={network.icon} />
                </span>
                <span className="footer-network-arrow">
                  <Arrow diagonal />
                </span>
              </div>
              <div className="footer-network-copy">
                <strong>{network.name}</strong>
                <span>{network.detail}</span>
              </div>
              <span className="footer-network-number" aria-hidden="true">
                {network.number} / EXPLORE
              </span>
            </ExternalLink>
          ))}
        </div>
        <div className="footer-utility-row">
          <p>
            Code with purpose.<span> Create with feeling.</span>
          </p>
          <div
            className="footer-experience-controls"
            role="group"
            aria-label="Experience controls"
          >
            <button onClick={onReplay}>
              <span className="footer-replay-symbol" aria-hidden="true">
                ↻
              </span>{" "}
              Replay intro
            </button>
            <button onClick={onToggleMotion} aria-pressed={motion}>
              <span
                className={`footer-motion-indicator${motion ? " is-active" : ""}`}
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
              </span>{" "}
              Motion {motion ? "on" : "off"}
            </button>
          </div>
        </div>
        <div className="footer-final-line">
          <span>© {time.getFullYear()} Vamsi Krishna Gajjela</span>
          <span className="footer-india-clock">
            <i /> INDIA{" "}
            <time>
              {new Intl.DateTimeFormat("en-IN", {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              }).format(time)}{" "}
              IST
            </time>
          </span>
          <a href={`mailto:${profile.email}`}>
            Let's connect <Arrow diagonal />
          </a>
        </div>
      </div>
    </footer>
  );
}

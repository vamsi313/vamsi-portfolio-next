import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export const INTRO_DURATION_MS = 4400;
export const INTRO_SESSION_KEY = "vamsi-world-intro-v3";

export default function WelcomeIntro({ onComplete }) {
  const rootRef = useRef(null);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  useEffect(() => {
    const root = rootRef.current;
    const startedAt = performance.now();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const skip = root.querySelector(".intro-skip");
    skip.focus({ preventScroll: true });
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () =>
          completeRef.current({
            elapsedMs: Math.round(performance.now() - startedAt),
          }),
      });
      timeline.fromTo(
        ".intro-orbit",
        { scale: 0.45, opacity: 0, rotation: -75 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 1.3,
          ease: "power3.out",
        },
        0,
      );
      timeline.fromTo(
        ".intro-word > span",
        { yPercent: 115, rotateX: 50, opacity: 0 },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.16,
          duration: 0.95,
          ease: "power4.out",
        },
        0.45,
      );
      timeline.fromTo(
        ".intro-caption",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75 },
        1.3,
      );
      timeline.fromTo(
        ".intro-progress-fill",
        { scaleX: 0 },
        { scaleX: 1, duration: 3.4, ease: "power1.inOut" },
        0.05,
      );
      timeline.to(
        ".intro-orbit",
        { rotation: 85, scale: 1.16, duration: 3.2, ease: "none" },
        0.25,
      );
      timeline.to(
        ".intro-word > span",
        { yPercent: -110, stagger: 0.07, duration: 0.55, ease: "power3.in" },
        3.2,
      );
      timeline.to(
        ".intro-caption, .intro-identity, .intro-progress, .intro-skip",
        { opacity: 0, duration: 0.3 },
        3.3,
      );
      timeline.to(
        ".intro-orbit",
        { scale: 2.2, opacity: 0, duration: 0.8, ease: "power3.in" },
        3.4,
      );
      timeline.to(
        root,
        { clipPath: "inset(0 0 100% 0)", duration: 0.75, ease: "power4.inOut" },
        3.65,
      );
    }, root);
    const escape = (event) => {
      if (event.key === "Escape") completeRef.current({ skipped: true });
    };
    document.addEventListener("keydown", escape);
    return () => {
      context.revert();
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <div
      className="welcome-intro"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Vamsi Krishna's world"
    >
      <div className="intro-grain" aria-hidden="true" />
      <div className="intro-identity">
        <span className="intro-vk">
          VK<span>✦</span>
        </span>
        <span>
          VAMSI KRISHNA GAJJELA
          <br />
          <b>PERSONAL PORTFOLIO / 2026</b>
        </span>
      </div>
      <button
        className="intro-skip"
        onClick={() => onComplete({ skipped: true })}
      >
        Skip intro <span>↗</span>
      </button>
      <div className="intro-orbit" aria-hidden="true">
        <i />
        <i />
        <i />
        <span />
      </div>
      <div className="intro-title" aria-hidden="true">
        <span className="intro-word">
          <span>WELCOME TO</span>
        </span>
        <span className="intro-word accent">
          <span>
            MY WORLD<span className="intro-star">✦</span>
          </span>
        </span>
        <p className="intro-caption">
          A place where curiosity becomes creation.
        </p>
      </div>
      <div className="intro-progress" aria-hidden="true">
        <span>IDEAS. SYSTEMS. EXPERIENCES.</span>
        <div>
          <b className="intro-progress-fill" />
        </div>
        <span>STEP INSIDE ↗</span>
      </div>
    </div>
  );
}

import React, { useEffect, useRef } from "react";

export default function HeroVisual({ motion }) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    const reset = () => {
      host.style.setProperty("--portrait-x", "0deg");
      host.style.setProperty("--portrait-y", "0deg");
    };
    reset();
    if (!motion || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event) => {
      host.style.setProperty(
        "--portrait-x",
        `${(event.clientY / innerHeight - 0.5) * -7}deg`,
      );
      host.style.setProperty(
        "--portrait-y",
        `${(event.clientX / innerWidth - 0.5) * 9}deg`,
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, [motion]);
  return (
    <div className="portrait-reactor" ref={ref}>
      <div className="portrait-starfield" aria-hidden="true" />
      <div className="portrait-halo" aria-hidden="true" />
      <div className="portrait-orbit orbit-one" aria-hidden="true">
        <i />
      </div>
      <div className="portrait-orbit orbit-two" aria-hidden="true">
        <i />
      </div>
      <div className="portrait-orbit orbit-three" aria-hidden="true" />
      <div className="hero-portrait-frame">
        <img
          src="/assets/portrait-original.webp"
          alt="Vamsi Krishna Gajjela"
          width="1254"
          height="1254"
          fetchPriority="high"
        />
      </div>
      <span className="portrait-coordinate" aria-hidden="true">
        VK / THE PERSON BEHIND THE WORK
      </span>
    </div>
  );
}

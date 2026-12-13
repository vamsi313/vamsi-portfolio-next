import React, { useEffect, useRef, useState } from "react";
import { Arrow, ExternalLink } from "./Primitives.jsx";
import { profile } from "../data.js";

const links = [
  ["work", "Work / Projects"],
  ["about", "Who am I"],
  ["expertise", "Stack"],
  ["creative", "Creative"],
  ["education", "Education"],
];

export default function Header({ onReplay, motion = true, onToggleMotion }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  useEffect(() => {
    const header = headerRef.current;
    let previousY = Math.max(0, window.scrollY);
    let travel = 0;
    let direction = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Clamp elastic overscroll so it cannot reverse the navigation direction.
      const y = Math.max(
        0,
        Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight),
      );
      const delta = y - previousY;
      previousY = y;
      setScrolled(y > 80);
      if (
        open || y < 160 || header.querySelector(":focus-visible") ||
        document.querySelector("dialog[open]")
      ) {
        setHidden(false);
        travel = 0;
        return;
      }
      if (Math.abs(delta) < 1) return;
      const nextDirection = Math.sign(delta);
      travel = nextDirection === direction
        ? travel + Math.abs(delta)
        : Math.abs(delta);
      direction = nextDirection;
      if (travel >= (direction > 0 ? 36 : 20)) {
        setHidden(direction > 0);
        travel = 0;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [open]);
  useEffect(() => {
    const header = headerRef.current;
    const measure = () => {
      const top = parseFloat(getComputedStyle(header).top) || 0;
      document.documentElement.style.setProperty(
        "--navigation-clearance",
        `${Math.ceil(header.offsetHeight + top + 18)}px`,
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      document.documentElement.style.removeProperty("--navigation-clearance");
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-15% 0px -65% 0px" },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));
    const desktop = window.matchMedia("(min-width: 861px)");
    const closeDesktop = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeDesktop);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", closeDesktop);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();
    const keydown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = [
          ...menuRef.current.querySelectorAll("a"),
          toggleRef.current,
        ];
        const first = focusable[0],
          last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", keydown);
    };
  }, [open]);
  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${hidden && !open ? " is-reading" : ""}`}
      ref={headerRef}
      onFocusCapture={() => setHidden(false)}
    >
      <nav className="navigation" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          aria-label="Vamsi Krishna home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            v<span>k</span>
            <b>.</b>
          </span>
          <span className="brand-name">
            Vamsi Krishna<span>Developer / Visual storyteller</span>
          </span>
        </a>
        <div
          className={`nav-menu${open ? " is-open" : ""}`}
          ref={menuRef}
          id="nav-menu"
        >
          <div className="nav-links">
            {links.map(([id, label]) => (
              <a
                href={`#${id}`}
                key={id}
                aria-current={active === id ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="desktop-contact"
              aria-current={active === "contact" ? "page" : undefined}
            >
              Contact
            </a>
            <a
              href="#contact"
              className="mobile-contact"
              onClick={() => setOpen(false)}
            >
              Let's talk <Arrow diagonal />
            </a>
          </div>
          <ExternalLink href={profile.resume} className="nav-resume">
            Résumé <Arrow diagonal />
          </ExternalLink>
        </div>
        <div className="nav-tools">
          <button
            className="nav-replay"
            onClick={() => {
              setOpen(false);
              onReplay?.();
            }}
            aria-label="Replay welcome intro"
            title="Replay welcome intro"
          >
            ↻
          </button>
          <button
            className="nav-motion"
            onClick={onToggleMotion}
            aria-pressed={motion}
            aria-label={motion ? "Pause animations" : "Enable animations"}
            title={motion ? "Pause animations" : "Enable animations"}
          >
            {motion ? "◉" : "○"}
          </button>
        </div>
        <button
          className={`menu-toggle${open ? " is-open" : ""}`}
          ref={toggleRef}
          aria-controls="nav-menu"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </nav>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  );
}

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
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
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
    <header className="site-header">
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

import React, { useEffect, useRef, useState } from "react";
import { projects, projectCategories } from "../projects.js";
import { Arrow, ExternalLink, Icon } from "../components/Primitives.jsx";
import ProductPreview from "./ProductPreviews.jsx";

const order = [
  "iq-plus-plus",
  "japa-track",
  "yatra-guard",
  "campusfind",
  "career-gateway",
  "quicklink",
  "reviewshield",
];
const orderedProjects = order
  .map((id) => projects.find((project) => project.id === id))
  .filter(Boolean);
const context = {
  "japa-track": [
    "COMMUNITY IMPACT",
    "ISKCON Vijayawada",
    "University chanting analytics",
  ],
  "yatra-guard": [
    "SAFETY & COORDINATION",
    "Tirumala · Kumbh Mela",
    "AI-assisted crowd awareness",
  ],
  "iq-plus-plus": [
    "LEARNING & CONSISTENCY",
    "Telegram-first experience",
    "Logical thinking & coding",
  ],
  campusfind: [
    "EVERYDAY PROBLEMS",
    "Campus community",
    "Lost-and-found coordination",
  ],
  "career-gateway": [
    "STUDENT POSSIBILITIES",
    "Career exploration",
    "Skills, interests & resources",
  ],
  quicklink: [
    "BACKEND ENGINEERING",
    "URLs, simplified",
    "Caching & persistent data",
  ],
  reviewshield: [
    "ONGOING EXPLORATION",
    "Language & trust",
    "NLP classification workflow",
  ],
};

function CaseDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!project) return;
    const dialog = ref.current,
      previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, [project]);
  if (!project) return null;
  const details = context[project.id];

  return (
    <dialog
      className="case-dialog-v3"
      ref={ref}
      aria-labelledby="case-title"
      aria-describedby="case-summary"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="case-dialog-inner"
        style={{ "--project-accent": project.accent }}
      >
        <div className="case-dialog-toolbar">
          <span>INSIDE THE PROJECT / {project.title.toUpperCase()}</span>
          <button onClick={onClose} aria-label="Close project details">
            ×
          </button>
        </div>
        <div className="case-dialog-heading">
          <span className="section-eyebrow">
            <i />
            {details[0]}
          </span>
          <h2 id="case-title">
            {project.title}
            <span>↗</span>
          </h2>
          <p>{project.subtitle}</p>
        </div>
        <div className="case-product-preview">
          <ProductPreview projectId={project.id} />
        </div>
        <div className="case-dialog-body">
          <p className="case-summary" id="case-summary">
            {project.summary}
          </p>
          <div className="case-context-row">
            <span>
              <b>CONTEXT</b>
              {details[1]}
            </span>
            <span>
              <b>FOCUS</b>
              {details[2]}
            </span>
            <span>
              <b>STATUS</b>
              {project.inProgress
                ? "In development"
                : project.live
                  ? "Live application"
                  : "Project prototype"}
            </span>
          </div>
          <div className="case-columns-v3">
            <div>
              <span>01 / THE PROBLEM</span>
              <h3>Why it matters.</h3>
              <p>{project.challenge}</p>
            </div>
            <div>
              <span>02 / THE BUILD</span>
              <h3>How I approached it.</h3>
              <p>{project.approach}</p>
            </div>
          </div>
          <div className="case-workflow">
            <span className="section-eyebrow">03 / THE SYSTEM AT A GLANCE</span>
            <ol>
              {project.architecture.map((item, index) => (
                <li key={item}>
                  <span>0{index + 1}</span>
                  <b>{item}</b>
                  {index !== project.architecture.length - 1 && <Arrow />}
                </li>
              ))}
            </ol>
          </div>
          <div className="case-feature-columns">
            <div>
              <span className="section-eyebrow">04 / WHAT'S INSIDE</span>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>
                    <span>↗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="section-eyebrow">THE TOOLKIT</span>
              <div className="tech-pills">
                {project.technologies.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
          {project.note && <p className="case-note">{project.note}</p>}
          <div className="case-dialog-actions">
            {project.live && (
              <ExternalLink
                href={project.live}
                className="cosmic-button primary"
              >
                Open live project <Arrow diagonal />
              </ExternalLink>
            )}
            {project.code && (
              <ExternalLink
                href={project.code}
                className="cosmic-button secondary"
              >
                <Icon name="fab fa-github" /> Explore code <Arrow diagonal />
              </ExternalLink>
            )}
            {project.private && (
              <span className="private-source">
                <Icon name="fas fa-lock" /> Private source repository
              </span>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function ProjectExplorer({ activeId, onSelect }) {
  const [category, setCategory] = useState("All work");
  const [modal, setModal] = useState(null);
  const [compact, setCompact] = useState(
    () => window.matchMedia("(max-width: 800px)").matches,
  );
  const lastFocus = useRef(null);
  const tabsRef = useRef(null);
  const visible = orderedProjects.filter(
    (project) => category === "All work" || project.category === category,
  );
  const project = visible.find((item) => item.id === activeId) || visible[0];
  const details = context[project.id];
  useEffect(() => {
    if (!compact || !tabsRef.current) return;
    const rail = tabsRef.current;
    const selected = rail.querySelector('[aria-selected="true"]');
    if (!selected) return;
    const box = selected.getBoundingClientRect();
    const frame = rail.getBoundingClientRect();
    if (box.left < frame.left || box.right > frame.right) {
      rail.scrollTo({
        left: rail.scrollLeft + box.left - frame.left - 12,
        behavior:
          document.documentElement.dataset.motion === "off"
            ? "instant"
            : "smooth",
      });
    }
  }, [activeId, category, compact]);
  useEffect(() => {
    if (
      category !== "All work" &&
      !orderedProjects.some(
        (item) => item.id === activeId && item.category === category,
      )
    )
      setCategory("All work");
  }, [activeId, category]);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 800px)");
    const change = () => setCompact(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  function filter(item) {
    setCategory(item);
    const next = orderedProjects.filter(
      (project) => item === "All work" || project.category === item,
    );
    if (!next.some((project) => project.id === activeId)) onSelect(next[0].id);
  }
  function choose(id) {
    onSelect(id);
  }
  function onKey(event, index) {
    const direction = ["ArrowDown", "ArrowRight"].includes(event.key)
      ? 1
      : ["ArrowUp", "ArrowLeft"].includes(event.key)
        ? -1
        : 0;
    if (!direction && !["Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? visible.length - 1
          : (index + direction + visible.length) % visible.length;
    choose(visible[next].id);
    tabsRef.current
      ?.querySelectorAll("[role=tab]")
      [next]?.focus({ preventScroll: true });
  }
  function openCase() {
    lastFocus.current = document.activeElement;
    setModal(project);
  }
  function closeCase() {
    setModal(null);
    requestAnimationFrame(() =>
      lastFocus.current?.focus({ preventScroll: true }),
    );
  }
  return (
    <section className="project-sector" id="work" aria-labelledby="work-title">
      <span id="projects" className="anchor-alias" />
      <div className="cosmic-container">
        <div className="sector-heading" data-cinema-reveal>
          <span className="section-eyebrow">
            <b>01</b> SELECTED WORK / PROJECTS
          </span>
          <div>
            <h2 id="work-title">
              Built to do
              <br />
              <span>something that matters.</span>
            </h2>
            <p>
              Communities. Campuses. Pilgrimage journeys.
              <br />
              Explore the problems, the systems, and the decisions behind seven
              things I've built.
            </p>
          </div>
        </div>
        <div className="project-browser-toolbar">
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects"
          >
            {projectCategories.map((item) => (
              <button
                key={item}
                aria-pressed={category === item}
                className={category === item ? "active" : ""}
                onClick={() => filter(item)}
              >
                {item}
                {item === "All work" && <b>07</b>}
              </button>
            ))}
          </div>
          <span className="project-browser-hint">
            <span /> Choose a project. Try the interface.
          </span>
        </div>
        <div className="project-command-center" data-cinema-reveal>
          <div
            className="project-navigation"
            ref={tabsRef}
            role="tablist"
            aria-label="Project explorer"
            aria-orientation={compact ? "horizontal" : "vertical"}
          >
            {visible.map((item) => (
              <button
                key={item.id}
                role="tab"
                id={`project-tab-${item.id}`}
                aria-selected={project.id === item.id}
                aria-controls="active-project-panel"
                tabIndex={project.id === item.id ? 0 : -1}
                className={project.id === item.id ? "active" : ""}
                onClick={() => choose(item.id)}
                onKeyDown={(event) => onKey(event, visible.indexOf(item))}
              >
                <span className="project-nav-index">
                  0{orderedProjects.indexOf(item) + 1}
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{context[item.id][0]}</small>
                </span>
                <Arrow diagonal />
              </button>
            ))}
          </div>
          <div
            className="active-project-panel"
            id="active-project-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${project.id}`}
            style={{ "--project-accent": project.accent }}
          >
            <div className="project-panel-top">
              <span>
                <i />
                {details[0]}
              </span>
              <span>
                {project.inProgress
                  ? "IN DEVELOPMENT"
                  : project.live
                    ? "LIVE APPLICATION"
                    : "ENGINEERING PROJECT"}{" "}
                <span className="project-panel-dot" />
              </span>
            </div>
            <div className="project-preview-slot" key={project.id}>
              <ProductPreview projectId={project.id} />
            </div>
            <div className="project-focus-copy">
              <div>
                <span>{details[1]}</span>
                <h3>
                  {project.title}
                  <span>↗</span>
                </h3>
                <p>{project.summary}</p>
                <div className="tech-pills">
                  {project.technologies.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="project-focus-actions">
                <button className="cosmic-button primary" onClick={openCase}>
                  Inside the project <Arrow />
                </button>
                {project.live ? (
                  <ExternalLink
                    href={project.live}
                    className="cosmic-text-link"
                  >
                    Visit live application <Arrow diagonal />
                  </ExternalLink>
                ) : project.code ? (
                  <ExternalLink
                    href={project.code}
                    className="cosmic-text-link"
                  >
                    Explore source <Icon name="fab fa-github" />
                  </ExternalLink>
                ) : (
                  <span className="in-development-note">
                    An ongoing exploration.
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="project-sector-footer">
          <span>Every project starts with a question worth asking.</span>
          <ExternalLink href="https://github.com/vamsi313">
            The wider collection on GitHub <Arrow diagonal />
          </ExternalLink>
        </div>
      </div>
      <CaseDialog project={modal} onClose={closeCase} />
    </section>
  );
}

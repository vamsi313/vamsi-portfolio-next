import React, { useState } from "react";
import { Arrow, Icon } from "../components/Primitives.jsx";
import { JapaPreview, YatraPreview } from "./ProjectVisualStories.jsx";
import iqPlusPlusLogo from "../assets/iq-plus-plus-logo.jpg";

function PreviewChrome({ name, status, children, className = "" }) {
  return (
    <div className={`product-preview ${className}`}>
      <div className="preview-chrome">
        <div className="window-dots">
          <i />
          <i />
          <i />
        </div>
        <span>{name}</span>
        <b>
          <i />
          {status || "INTERACTIVE PREVIEW"}
        </b>
      </div>
      {children}
    </div>
  );
}

function IQPreview() {
  const [answer, setAnswer] = useState(null);
  return (
    <PreviewChrome
      name="IQ++ / DAILY PRACTICE"
      status="TRY THE SAMPLE CHALLENGE"
      className="iq-preview"
    >
      <div className="iq-interface">
        <div className="iq-brand-panel">
          <img
            src={iqPlusPlusLogo}
            alt="IQ++ — 1% Better Every Day"
            width="640"
            height="640"
            decoding="async"
          />
          <span>
            <Icon name="fab fa-telegram" /> TELEGRAM-FIRST LEARNING
          </span>
        </div>
        <div className="iq-challenge">
          <span className="product-kicker">
            A LITTLE CHALLENGE. A SHARPER MIND.
          </span>
          <h4>
            Give your curiosity
            <br />
            something to solve.
          </h4>
          <p>Find the next number in the sequence.</p>
          <div className="number-sequence">
            <b>2</b>
            <b>6</b>
            <b>12</b>
            <b>20</b>
            <b>?</b>
          </div>
          <div
            className="answer-grid"
            role="group"
            aria-label="Choose the next number in the IQ++ sample sequence"
          >
            {[24, 28, 30, 32].map((n) => (
              <button
                key={n}
                className={
                  answer === n ? (n === 30 ? "correct" : "incorrect") : ""
                }
                aria-pressed={answer === n}
                onClick={() => setAnswer(n)}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="answer-explanation" role="status">
            {answer === null
              ? "Try it. This one runs right here."
              : answer === 30
                ? "Exactly. The gaps are 4, 6, 8, then 10. A little better, every day."
                : "Look at the gaps: 4, 6, 8… What comes next?"}
          </div>
        </div>
      </div>
    </PreviewChrome>
  );
}

const campusItems = [
  {
    id: 1,
    name: "Scientific calculator",
    category: "Electronics",
    location: "Library",
    type: "Found",
    icon: "fa-calculator",
  },
  {
    id: 2,
    name: "Notebook",
    category: "Stationery",
    location: "Academic block",
    type: "Lost",
    icon: "fa-book",
  },
  {
    id: 3,
    name: "Room keys",
    category: "Accessories",
    location: "Cafeteria",
    type: "Found",
    icon: "fa-key",
  },
  {
    id: 4,
    name: "Black headphones",
    category: "Electronics",
    location: "Library",
    type: "Lost",
    icon: "fa-headphones",
  },
];
function CampusPreview() {
  const [filter, setFilter] = useState("All items"),
    [search, setSearch] = useState(""),
    [selected, setSelected] = useState(null);
  const visible = campusItems.filter(
    (item) =>
      (filter === "All items" || item.type === filter) &&
      `${item.name} ${item.category} ${item.location}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <PreviewChrome
      name="CAMPUSFIND"
      status="TRY SEARCH & FILTERS"
      className="campus-preview"
    >
      <div className="campus-top">
        <span>
          <Icon name="fas fa-location-dot" /> CampusFind
        </span>
        <b>LOST ON CAMPUS. FOUND TOGETHER.</b>
      </div>
      <div className="campus-intro">
        <h4>
          Your things have a way
          <br />
          of finding their way back.
        </h4>
        <label className="campus-search">
          <Icon name="fas fa-magnifying-glass" />
          <input
            aria-label="Search sample CampusFind items"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Try ‘library’ or ‘keys’"
          />
        </label>
      </div>
      <div
        className="preview-tabs"
        role="group"
        aria-label="CampusFind sample item filters"
      >
        {["All items", "Lost", "Found"].map((item) => (
          <button
            key={item}
            aria-pressed={filter === item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="campus-item-grid">
        {visible.map((item) => (
          <button
            key={item.id}
            className={`campus-item${selected === item.id ? " selected" : ""}`}
            onClick={() => setSelected(item.id)}
          >
            <span className="campus-item-icon">
              <Icon name={`fas ${item.icon}`} />
            </span>
            <span className={`item-state ${item.type.toLowerCase()}`}>
              {item.type}
            </span>
            <strong>{item.name}</strong>
            <small>
              <Icon name="fas fa-location-dot" /> {item.location}
            </small>
          </button>
        ))}
        {!visible.length && (
          <p className="empty-preview">
            No sample items match. Try another search.
          </p>
        )}
      </div>
      <p className="preview-disclaimer" role="status">
        {selected
          ? "Matching considers category, location, and description words. Students confirm ownership."
          : "Sample items for this interactive preview. No actual lost-property reports are displayed."}
      </p>
    </PreviewChrome>
  );
}

function CareerPreview() {
  const [interest, setInterest] = useState("Java");
  const roles = {
    Java: [
      "Backend engineering",
      "Spring Boot",
      "REST APIs",
      "Database design",
    ],
    React: [
      "Frontend engineering",
      "Component design",
      "State management",
      "Web interfaces",
    ],
    Python: [
      "AI & data exploration",
      "Data preparation",
      "Python tooling",
      "Model fundamentals",
    ],
  };
  return (
    <PreviewChrome
      name="CAREER GATEWAY"
      status="EXPLORE THE INTERFACE"
      className="career-preview"
    >
      <div className="career-sidebar">
        <span className="career-symbol">
          C<span>G</span>
        </span>
        <span className="active">
          <Icon name="fas fa-compass" />
        </span>
        <span>
          <Icon name="fas fa-layer-group" />
        </span>
        <span>
          <Icon name="fas fa-book-open" />
        </span>
      </div>
      <div className="career-main">
        <div className="product-kicker">A DIRECTION THAT STARTS WITH YOU</div>
        <h4>
          Curiosity today.
          <br />
          Possibilities tomorrow.
        </h4>
        <p>Select an interest to explore a sample learning direction.</p>
        <div
          className="career-interests"
          role="group"
          aria-label="Career Gateway sample interests"
        >
          {Object.keys(roles).map((name) => (
            <button
              key={name}
              aria-pressed={interest === name}
              className={interest === name ? "active" : ""}
              onClick={() => setInterest(name)}
            >
              <Icon
                name={
                  name === "Java"
                    ? "fab fa-java"
                    : name === "React"
                      ? "fab fa-react"
                      : "fab fa-python"
                }
              />
              {name}
            </button>
          ))}
        </div>
        <div className="career-path" key={interest}>
          <span>EXAMPLE EXPLORATION PATH</span>
          <h5>
            {roles[interest][0]} <Arrow diagonal />
          </h5>
          <div>
            {roles[interest].slice(1).map((step, i) => (
              <span key={step}>
                <b>0{i + 1}</b>
                {step}
              </span>
            ))}
          </div>
        </div>
        <p className="preview-disclaimer">
          Interface demonstration, not a personalized career recommendation.
        </p>
      </div>
    </PreviewChrome>
  );
}

function QuickLinkPreview() {
  const [value, setValue] = useState(
      "https://example.com/a/very/long/project-link",
    ),
    [result, setResult] = useState(""),
    [error, setError] = useState("");
  function shorten(event) {
    event.preventDefault();
    try {
      const url = new URL(value);
      if (!["https:", "http:"].includes(url.protocol)) throw new Error();
      let hash = 2166136261;
      for (const c of url.href) {
        hash ^= c.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
      }
      setResult(`/r/${(hash >>> 0).toString(36)}`);
      setError("");
    } catch {
      setError("Enter a valid http or https URL.");
      setResult("");
    }
  }
  return (
    <PreviewChrome
      name="QUICKLINK"
      status="LOCAL INTERACTIVE DEMO"
      className="quicklink-preview"
    >
      <div className="link-orbit" aria-hidden="true">
        <Icon name="fas fa-link" />
        <i />
        <i />
      </div>
      <span className="product-kicker">LESS LINK. MORE POSSIBILITY.</span>
      <h4>
        Long story.
        <br />
        <span>Short link.</span>
      </h4>
      <form onSubmit={shorten}>
        <label>
          <span className="sr-only">URL for the local QuickLink preview</span>
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            inputMode="url"
            required
          />
        </label>
        <button type="submit" aria-label="Generate a sample short path">
          <Arrow />
        </button>
      </form>
      <div className="short-result" role="status">
        {error ||
          (result ? (
            <>
              <span>EXAMPLE SHORT PATH</span>
              <strong>{result}</strong>
              <small>Preview only. No URL is sent or stored.</small>
            </>
          ) : (
            <span>
              Try the shortening interaction. Everything stays in this preview.
            </span>
          ))}
      </div>
    </PreviewChrome>
  );
}

function ReviewPreview() {
  const [step, setStep] = useState(0);
  const stages = [
    ["Review text", "Start with the language of a product review."],
    ["Text preparation", "Normalize text and prepare useful features."],
    [
      "Classification",
      "Explore patterns through an NLP classification workflow.",
    ],
    [
      "Interpretation",
      "Present experimental signals clearly, with appropriate context.",
    ],
  ];
  return (
    <PreviewChrome
      name="REVIEWSHIELD AI"
      status="RESEARCH / IN DEVELOPMENT"
      className="review-preview"
    >
      <div className="review-preview-heading">
        <Icon name="fas fa-shield-halved" />
        <span className="product-kicker">READING BETWEEN THE FIVE STARS</span>
        <h4>
          What does a review
          <br />
          <em>really say?</em>
        </h4>
      </div>
      <div
        className="nlp-pipeline"
        role="group"
        aria-label="Explore ReviewShield AI pipeline stages"
      >
        {stages.map(([label], i) => (
          <button
            key={label}
            aria-pressed={step === i}
            className={step === i ? "active" : ""}
            onClick={() => setStep(i)}
          >
            <span>0{i + 1}</span>
            <Icon
              name={
                [
                  "fas fa-comment-dots",
                  "fas fa-sliders",
                  "fas fa-brain",
                  "fas fa-chart-simple",
                ][i]
              }
            />
            <b>{label}</b>
          </button>
        ))}
      </div>
      <div className="pipeline-description" role="status">
        <span>0{step + 1} /</span>
        <p>{stages[step][1]}</p>
      </div>
      <p className="preview-disclaimer">
        An interface for explaining the planned workflow. No model inference or
        authenticity claim is made here.
      </p>
    </PreviewChrome>
  );
}

export default function ProductPreview({ projectId }) {
  const previews = {
    "japa-track": JapaPreview,
    "yatra-guard": YatraPreview,
    "iq-plus-plus": IQPreview,
    campusfind: CampusPreview,
    "career-gateway": CareerPreview,
    quicklink: QuickLinkPreview,
    reviewshield: ReviewPreview,
  };
  const Component = previews[projectId] || CareerPreview;
  return <Component key={projectId} />;
}

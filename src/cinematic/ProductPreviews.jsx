import React, { useState } from "react";
import { Arrow, Icon } from "../components/Primitives.jsx";
import { JapaPreview, ProjectArtwork } from "./ProjectVisualStories.jsx";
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
  if (["yatra-guard", "campusfind", "career-gateway"].includes(projectId)) {
    return <ProjectArtwork key={projectId} projectId={projectId} />;
  }
  const previews = {
    "japa-track": JapaPreview,
    "iq-plus-plus": IQPreview,
    quicklink: QuickLinkPreview,
    reviewshield: ReviewPreview,
  };
  const Component = previews[projectId] || IQPreview;
  return <Component key={projectId} />;
}

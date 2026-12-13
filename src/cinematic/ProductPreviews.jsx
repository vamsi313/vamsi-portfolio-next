import React, { useId, useState } from "react";
import { Arrow, Icon } from "../components/Primitives.jsx";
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

function JapaPreview() {
  const chartId = `chant-${useId().replace(/:/g, "")}`;
  const [college, setCollege] = useState("All universities");
  const [period, setPeriod] = useState("Campaign");
  const values = {
    "All universities": [36, 48, 41, 64, 53, 75, 69, 84, 78, 92],
    KLU: [25, 38, 35, 57, 50, 66, 62, 77, 70, 88],
    VIT: [19, 29, 42, 37, 55, 49, 70, 66, 81, 86],
    "SRM AP": [32, 25, 44, 53, 43, 68, 61, 80, 74, 89],
  };
  const series = values[college].map((n, index) =>
    period === "Week" ? Math.max(10, n - (index % 2) * 15) : n,
  );
  const path = series
    .map((n, index) => `${index ? "L" : "M"} ${12 + index * 47} ${130 - n}`)
    .join(" ");
  return (
    <PreviewChrome
      name="JAPA TRACK"
      status="PRODUCT INTERFACE STUDY"
      className="japa-preview"
    >
      <div className="japa-preview-head">
        <div>
          <span className="product-kicker">ISKCON VIJAYAWADA</span>
          <h4>
            Every chant.
            <br />
            <em>One collective offering.</em>
          </h4>
          <p>Hari Nama Japa Yagna · University dashboard</p>
        </div>
        <div className="mantra-symbol" aria-hidden="true">
          ॐ<span>HARI NAMA</span>
        </div>
      </div>
      <div className="japa-controls">
        <div
          className="preview-tabs"
          role="group"
          aria-label="Japa preview university"
        >
          {Object.keys(values).map((item) => (
            <button
              key={item}
              className={college === item ? "active" : ""}
              aria-pressed={college === item}
              onClick={() => setCollege(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div
          className="period-tabs"
          role="group"
          aria-label="Japa preview period"
        >
          {["Week", "Campaign"].map((item) => (
            <button
              key={item}
              className={period === item ? "active" : ""}
              aria-pressed={period === item}
              onClick={() => setPeriod(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="japa-chart-layout">
        <div className="chant-chart">
          <div className="chart-heading">
            <span>
              {college === "All universities"
                ? "Collective chanting journey"
                : `${college} · Chanting journey`}
            </span>
            <b>ILLUSTRATIVE TREND ↗</b>
          </div>
          <svg
            viewBox="0 0 450 150"
            role="img"
            aria-label={`Illustrative ${period.toLowerCase()} trend for ${college}`}
          >
            <defs>
              <linearGradient id={chartId} x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#f5ba72" stopOpacity=".24" />
                <stop offset="1" stopColor="#f5ba72" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g stroke="#ffffff0a">
              <path d="M10 35h430M10 70h430M10 105h430M10 140h430" />
            </g>
            <path
              className="chart-area"
              key={`${college}-${period}`}
              d={`${path} L435 145 L12 145 Z`}
              fill={`url(#${chartId})`}
            />
            <path
              className="chart-line"
              d={path}
              fill="none"
              stroke="#eac18a"
              strokeWidth="2.5"
            />
            {series.map((n, i) => (
              <circle
                key={i}
                cx={12 + i * 47}
                cy={130 - n}
                r="3"
                fill="#f7cc94"
              />
            ))}
          </svg>
          <div className="chart-axis">
            <span>CAMPAIGN BEGINS</span>
            <span>COLLECTIVE PROGRESS</span>
          </div>
        </div>
        <div className="japa-goal">
          <div className="goal-ring">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="43"
                fill="none"
                stroke="#e5b77d11"
                strokeWidth="5"
              />
              <circle
                cx="50"
                cy="50"
                r="43"
                fill="none"
                stroke="#dfb67b"
                strokeWidth="5"
                strokeDasharray="190 270"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <strong>
              100<span>CRORE</span>
            </strong>
          </div>
          <p>
            Holy names
            <br />
            <b>Campaign goal</b>
          </p>
        </div>
      </div>
      <div className="japa-preview-footer">
        <span>
          <Icon name="fas fa-university" /> KLU · VIT · SRM AP & participating
          universities
        </span>
        <span>Illustrative preview · no participant records</span>
      </div>
    </PreviewChrome>
  );
}

function YatraPreview() {
  const prefix = `map-${useId().replace(/:/g, "")}`;
  const [destination, setDestination] = useState("Tirumala");
  const [route, setRoute] = useState(false);
  const destinations = ["Tirumala", "Kumbh Mela", "Varanasi"];
  return (
    <PreviewChrome
      name="YATRAGUARD / COMMAND VIEW"
      status="PROTOTYPE · SAMPLE DATA"
      className="yatra-preview"
    >
      <div className="yatra-toolbar">
        <span className="yatra-brand">
          <Icon name="fas fa-shield-halved" /> YatraGuard
        </span>
        <div
          className="preview-tabs"
          role="group"
          aria-label="YatraGuard preview destination"
        >
          {destinations.map((name) => (
            <button
              key={name}
              aria-pressed={name === destination}
              className={name === destination ? "active" : ""}
              onClick={() => {
                setDestination(name);
                setRoute(false);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className={`yatra-map${route ? " route-active" : ""}`}>
        <svg
          viewBox="0 0 700 340"
          role="img"
          aria-label={`Illustrative ${destination} crowd-management interface with ${route ? "an alternative route highlighted" : "sample crowd zones"}`}
        >
          <defs>
            <pattern
              id={`${prefix}-map-grid`}
              width="34"
              height="34"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M34 0H0V34"
                fill="none"
                stroke="#7eaaac10"
                strokeWidth=".7"
              />
            </pattern>
            <radialGradient id={`${prefix}-crowd-hot`}>
              <stop stopColor="#fb756b" stopOpacity=".48" />
              <stop offset="1" stopColor="#fb756b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${prefix}-crowd-warm`}>
              <stop stopColor="#f9bb63" stopOpacity=".4" />
              <stop offset="1" stopColor="#f9bb63" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="700" height="340" fill={`url(#${prefix}-map-grid)`} />
          <g fill="#142631" stroke="#28414a" strokeWidth="1">
            <path d="M70 40h100v60H70zM235 25h75v65h-75zM370 30h90v60h-90zM510 45h105v55H510zM70 230h85v65H70zM220 240h90v60h-90zM390 235h65v60h-65zM535 225h90v70h-90z" />
          </g>
          <g stroke="#344e59" strokeWidth="14" fill="none">
            <path d="M25 165H660M190 10v310M345 10v310M490 10v310" />
          </g>
          <g
            stroke="#73888d33"
            strokeWidth="1"
            fill="none"
            strokeDasharray="4 7"
          >
            <path d="M25 165H660M190 10v310M345 10v310M490 10v310" />
          </g>
          <circle cx="350" cy="165" r="88" fill={`url(#${prefix}-crowd-hot)`} />
          <circle
            cx="490"
            cy="150"
            r="70"
            fill={`url(#${prefix}-crowd-warm)`}
          />
          <g fill="#eea19a">
            {Array.from({ length: 18 }, (_, i) => (
              <circle
                key={i}
                cx={300 + ((i * 29) % 95)}
                cy={135 + ((i * 19) % 59)}
                r="2.3"
              />
            ))}
          </g>
          <path
            className="safer-route"
            d="M75 165 L190 165 L190 215 Q190 220 210 220 L490 220 L490 165 L615 165"
            fill="none"
            stroke="#6ce9c3"
            strokeWidth="4"
            strokeDasharray="8 6"
          />
          <g fill="#a0b4bb" fontSize="9" fontFamily="sans-serif">
            <text x="75" y="120">
              ENTRY APPROACH
            </text>
            <text x="302" y="111">
              MAIN QUEUE
            </text>
            <text x="511" y="120">
              EXIT CORRIDOR
            </text>
            <text x="252" y="264">
              ALTERNATIVE WALKWAY
            </text>
          </g>
          <g>
            <circle cx="75" cy="165" r="7" fill="#7ceac9" />
            <circle cx="615" cy="165" r="7" fill="#77b4ff" />
            <circle cx="350" cy="165" r="7" fill="#e9867c" />
          </g>
        </svg>
        <div className="map-corner">
          <span className="map-pulse" />
          {destination}
          <small>Illustrative command interface</small>
        </div>
        <div className="density-legend">
          <span>
            <i className="density-low" />
            Lower density
          </span>
          <span>
            <i className="density-high" />
            Crowd build-up
          </span>
        </div>
      </div>
      <div className="yatra-bottom">
        <div>
          <strong>
            {route
              ? "Alternative route visualized"
              : "Awareness before escalation."}
          </strong>
          <span role="status">
            {route
              ? "A preview of safer-route communication."
              : "Crowd awareness · Family hub · SOS coordination"}
          </span>
        </div>
        <button onClick={() => setRoute((value) => !value)}>
          {route ? "Reset view" : "Explore route layer"} <Arrow />
        </button>
      </div>
    </PreviewChrome>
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

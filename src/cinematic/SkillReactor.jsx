import React, { useRef } from "react";
import { Icon } from "../components/Primitives.jsx";

const themes = {
  Backend: {
    id: "backend",
    color: "#79e8b7",
    secondary: "#69b7ff",
    caption: "SERVICES / DATA / CONNECTIONS",
  },
  Frontend: {
    id: "frontend",
    color: "#71cfff",
    secondary: "#b399ff",
    caption: "STRUCTURE / STATE / EXPERIENCE",
  },
  "AI & data": {
    id: "ai",
    color: "#c39aff",
    secondary: "#f2a5d0",
    caption: "MODELS / AGENTS / INTELLIGENCE",
  },
  Foundations: {
    id: "foundations",
    color: "#ffc782",
    secondary: "#86d9ed",
    caption: "LOGIC / SYSTEMS / POSSIBILITIES",
  },
};

function CoreArtwork({ theme }) {
  if (theme === "backend")
    return (
      <div className="server-sculpture">
        {[0, 1, 2].map((n) => (
          <div className="server-blade" key={n} style={{ "--blade": n }}>
            <span />
            <span />
            <span />
            <b>0{n + 1}</b>
            <i />
          </div>
        ))}
        <div className="server-floor" />
      </div>
    );
  if (theme === "frontend")
    return (
      <div className="interface-sculpture">
        <div className="interface-layer back">
          <i />
          <i />
          <i />
        </div>
        <div className="interface-layer middle">
          <span />
          <span />
          <span />
        </div>
        <div className="interface-layer front">
          <div className="mini-browser-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="mini-browser-body">
            <b />
            <div>
              <i />
              <i />
              <i />
            </div>
            <span />
          </div>
          <span className="interface-code">&lt;/&gt;</span>
        </div>
      </div>
    );
  if (theme === "ai")
    return (
      <div className="neural-sculpture">
        <div className="neural-shell shell-one" />
        <div className="neural-shell shell-two" />
        <div className="neural-shell shell-three" />
        <svg viewBox="0 0 200 180">
          {[0, 1, 2].flatMap((col) =>
            [0, 1, 2].flatMap((row) =>
              [0, 1, 2].map((next) => (
                <path
                  key={`${col}-${row}-${next}`}
                  d={`M ${30 + col * 47} ${40 + row * 49} L ${77 + col * 47} ${40 + next * 49}`}
                  className={(col + row + next) % 3 === 0 ? "lit" : ""}
                />
              )),
            ),
          )}
          {[0, 1, 2, 3].flatMap((col) =>
            [0, 1, 2].map((row) => (
              <circle
                key={`${col}-${row}`}
                cx={30 + col * 47}
                cy={40 + row * 49}
                r={col === 1 && row === 1 ? 7 : 4}
                style={{ "--pulse-delay": `${(col + row) * -0.4}s` }}
              />
            )),
          )}
        </svg>
        <div className="neural-core">
          <Icon name="fas fa-brain" />
        </div>
      </div>
    );
  return (
    <div className="foundation-sculpture">
      <div className="foundation-cube">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <i key={n}>
            <span />
            <span />
          </i>
        ))}
      </div>
      <div className="foundation-platform" />
      <span className="foundation-bit bit-a">01</span>
      <span className="foundation-bit bit-b">{`{ }`}</span>
      <span className="foundation-bit bit-c">∞</span>
    </div>
  );
}

export default function SkillReactor({ group, visible, selected, onSelect }) {
  const ref = useRef(null);
  const theme = themes[group];
  const active = visible.find(([label]) => label === selected);
  const reset = () => {
    ref.current?.style.setProperty("--reactor-x", "0deg");
    ref.current?.style.setProperty("--reactor-y", "0deg");
  };
  function move(event) {
    if (
      event.pointerType !== "mouse" ||
      document.documentElement.dataset.motion === "off"
    )
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    ref.current.style.setProperty(
      "--reactor-x",
      `${(-(event.clientY - rect.top - rect.height / 2) / rect.height) * 10}deg`,
    );
    ref.current.style.setProperty(
      "--reactor-y",
      `${((event.clientX - rect.left - rect.width / 2) / rect.width) * 14}deg`,
    );
  }
  return (
    <div
      className={`skill-reactor reactor-${theme.id}`}
      ref={ref}
      style={{
        "--reactor-color": theme.color,
        "--reactor-secondary": theme.secondary,
      }}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      <div className="reactor-topline">
        <span>
          <i />
          {group.toUpperCase()} / INTERACTIVE SYSTEM
        </span>
        <span>0{visible.length} TOOLS</span>
      </div>
      <div className="reactor-atmosphere" aria-hidden="true" />
      <div className="reactor-grid" aria-hidden="true" />
      <div className="reactor-orbit orbit-a" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="reactor-orbit orbit-b" aria-hidden="true">
        <i />
      </div>
      <div className="reactor-orbit orbit-c" aria-hidden="true" />
      <div className="reactor-scan" aria-hidden="true" />
      <svg
        className="reactor-connections"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        {visible.map(([label], index) => {
          const angle =
            ((-90 + (index * 360) / visible.length) * Math.PI) / 180;
          const x = 50 + 37 * Math.cos(angle),
            y = 49 + 37 * Math.sin(angle);
          return (
            <g key={label} className={selected === label ? "energized" : ""}>
              <path
                d={`M50 49 Q ${50 + (x - 50) * 0.7} ${49 + (y - 49) * 0.2} ${x} ${y}`}
              />
              <path
                className="reactor-signal"
                d={`M50 49 Q ${50 + (x - 50) * 0.7} ${49 + (y - 49) * 0.2} ${x} ${y}`}
              />
            </g>
          );
        })}
      </svg>
      <div className="reactor-core" key={group}>
        <div className="reactor-core-world" aria-hidden="true">
          <CoreArtwork theme={theme.id} />
        </div>
        <div className="reactor-core-caption">
          <span>IN FOCUS</span>
          <strong key={selected}>{selected}</strong>
          <i style={{ background: active?.[2] || theme.color }} />
        </div>
      </div>
      {visible.map(([label, icon, color], index) => {
        const angle = ((-90 + (index * 360) / visible.length) * Math.PI) / 180;
        return (
          <button
            className={`reactor-node${selected === label ? " active" : ""}`}
            key={label}
            style={{
              left: `${50 + 37 * Math.cos(angle)}%`,
              top: `${49 + 37 * Math.sin(angle)}%`,
              "--skill-color": color,
              "--node-index": index,
            }}
            aria-label={`Explore ${label}`}
            aria-pressed={selected === label}
            onClick={() => onSelect(label)}
            onFocus={() => onSelect(label)}
          >
            <span className="reactor-node-glint" />
            <Icon name={icon} />
            <span>{label}</span>
            <small>0{index + 1}</small>
          </button>
        );
      })}
      <div className="reactor-bottomline">
        <span>{theme.caption}</span>
        <span>SELECT A NODE ↗</span>
      </div>
    </div>
  );
}

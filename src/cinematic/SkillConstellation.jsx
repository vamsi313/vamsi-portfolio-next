import React, { useState } from "react";
import { skills } from "../data.js";
import SkillReactor from "./SkillReactor.jsx";

const groups = {
  Backend: ["Java", "Spring Boot", "Node.js", "SQL", "Hibernate", "REST APIs"],
  Frontend: ["React.js", "JavaScript", "HTML5", "CSS3"],
  "AI & data": [
    "Python",
    "Machine Learning",
    "Neural Networks",
    "Generative AI",
    "Agentic AI",
    "LLMs",
  ],
  Foundations: [
    "AWS",
    "CI/CD",
    "Data Structures",
    "OOP",
    "C",
    "Problem Solving",
  ],
};
const details = {
  "Agentic AI": [
    "Connect reasoning to useful action.",
    "Working with intelligent agents, tool use, and multi-step workflows to connect AI capabilities with practical applications.",
  ],
  LLMs: [
    "Work with language as an interface.",
    "Exploring large language models, prompt design, and language-driven application workflows alongside generative AI.",
  ],
  Java: [
    "The foundation beneath the interface.",
    "Used across Spring Boot projects including ReFind, Career Gateway, and QuickLink.",
  ],
  "Spring Boot": [
    "Turn a useful idea into an application.",
    "REST APIs, application services, and persistence workflows in my Java full-stack projects.",
  ],
  Spring: [
    "Connect services and application concerns.",
    "Part of the Java backend ecosystem I use alongside Spring Boot and Spring Security.",
  ],
  SQL: [
    "Give information a dependable structure.",
    "Relational data modeling and querying across MySQL and PostgreSQL-backed projects.",
  ],
  Hibernate: [
    "Connect application models to persistent data.",
    "Object-relational mapping in the Java and Spring Data JPA ecosystem.",
  ],
  "REST APIs": [
    "Make the pieces speak clearly.",
    "Interfaces between React clients, application services, and persistent data.",
  ],
  "React.js": [
    "The experience people actually touch.",
    "Interactive interfaces across Japa Track, IQ++, ReFind, and Career Gateway.",
  ],
  JavaScript: [
    "The language of the interaction.",
    "Application state, browser behavior, data transformations, and interactive UI.",
  ],
  HTML5: [
    "Start with a meaningful structure.",
    "Semantic content, usable forms, and accessible foundations for web experiences.",
  ],
  CSS3: [
    "Give structure an intentional expression.",
    "Responsive layouts, visual systems, and interaction details across the web.",
  ],
  "Node.js": [
    "Explore the broader JavaScript ecosystem.",
    "Part of my web-development toolkit and ongoing backend learning.",
  ],
  Python: [
    "A tool for logic, data, and exploration.",
    "Python / Flask learning workflows in IQ++ and NLP exploration in ReviewShield AI.",
  ],
  "Machine Learning": [
    "Learn to ask better questions of data.",
    "Classification experiments and the developing ReviewShield AI project.",
  ],
  "Neural Networks": [
    "Understand the models behind the terminology.",
    "An area of study and continued experimentation within AI and machine learning.",
  ],
  "Generative AI": [
    "Explore useful intelligent assistance.",
    "Learning through the AICTE-EduSkills internship and projects such as YatraGuard’s Gemini assistant.",
  ],
  Pandas: [
    "Make raw data easier to work with.",
    "Data handling and preparation within my Python and machine-learning toolkit.",
  ],
  NumPy: [
    "Build on a numerical foundation.",
    "Numerical operations and array-based work in Python learning and experiments.",
  ],
  AWS: [
    "Understand where software lives.",
    "Cloud fundamentals supported by AWS Certified Cloud Practitioner certification.",
  ],
  "CI/CD": [
    "Keep learning beyond the local build.",
    "Build, integration, and deployment concepts within my cloud-development toolkit.",
  ],
  "Data Structures": [
    "A clearer way to reason about problems.",
    "Practice across arrays, strings, two pointers, sliding window, heaps, stacks, queues, and recursion.",
  ],
  OOP: [
    "Give complex logic a useful structure.",
    "Core computer-science foundations applied in Java and backend development.",
  ],
  C: [
    "Learn closer to the fundamentals.",
    "A programming foundation from computer-science study and practice.",
  ],
  "Problem Solving": [
    "Stay with a question long enough to understand it.",
    "Algorithms, project decisions, debugging, and helping other students work through concepts.",
  ],
};
export default function SkillConstellation() {
  const [group, setGroup] = useState("Backend"),
    [selected, setSelected] = useState("Java");
  const visible = groups[group]
    .map((label) => skills.find((item) => item[0] === label))
    .filter(Boolean);
  const copy = details[selected];
  return (
    <section
      className="constellation-sector"
      id="expertise"
      aria-labelledby="stack-title"
    >
      <div className="cosmic-container">
        <div className="sector-heading" data-cinema-reveal>
          <span className="section-eyebrow">
            <b>03</b> THE WAY THINGS CONNECT
          </span>
          <div>
            <h2 id="stack-title">
              A toolkit.
              <br />
              <span>A thousand possibilities.</span>
            </h2>
            <p>
              From the first interaction to the last database query.
              <br />
              Explore the tools I use, study, and connect.
            </p>
          </div>
        </div>
        <div className="constellation-layout" data-cinema-reveal>
          <div className="constellation-copy">
            <div
              className="constellation-tabs"
              role="group"
              aria-label="Skill constellation categories"
            >
              {Object.keys(groups).map((name) => (
                <button
                  key={name}
                  aria-pressed={group === name}
                  className={group === name ? "active" : ""}
                  onClick={() => {
                    setGroup(name);
                    setSelected(groups[name][0]);
                  }}
                >
                  {name}
                  <span>↗</span>
                </button>
              ))}
            </div>
            <div className="skill-insight" key={selected} role="status">
              <span>IN FOCUS / {selected.toUpperCase()}</span>
              <h3>{copy[0]}</h3>
              <p>{copy[1]}</p>
            </div>
          </div>
          <SkillReactor
            group={group}
            visible={visible}
            selected={selected}
            onSelect={setSelected}
          />
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useRef, useState } from "react";
import {
  Arrow,
  ExternalLink,
  Icon,
  SectionHeading,
} from "../components/Primitives.jsx";
import { profile, certifications, experience } from "../data.js";
import { buildEmailHref } from "../email.js";
export function Education() {
  return (
    <section
      id="education"
      className="section journey-section"
      aria-labelledby="education-title"
    >
      <span id="journey" className="anchor-alias" />
      <div className="container">
        <SectionHeading
          number="05"
          eyebrow="EDUCATION & CONTINUED LEARNING"
          title="Education."
          accent="A foundation for what’s next."
          id="education-title"
        />
        <div className="education-profile" data-reveal>
          <img
            src="/assets/portrait-original.webp"
            alt="Vamsi Krishna Gajjela"
            width="1254"
            height="1254"
            loading="lazy"
          />
          <div>
            <span>THE STUDENT BEHIND THE WORK</span>
            <h3>Vamsi Krishna Gajjela</h3>
            <p>Computer Science & Engineering · KL University</p>
          </div>
          <a href={profile.resume} download="Vamsi_Krishna_Resume.pdf">
            View my academic story <Arrow diagonal />
          </a>
        </div>
        <div className="journey-columns">
          <div data-reveal>
            <div className="column-title">
              <Icon name="fas fa-graduation-cap" />
              <h3>Education</h3>
              <span>01—02</span>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <span className="timeline-period">
                  2024 — 2028 <b>IN PROGRESS</b>
                </span>
                <h4>
                  BTech, Computer Science
                  <br />& Engineering
                </h4>
                <p>KL University · Vijayawada</p>
                <span className="academic-score">
                  9.67 <small>/ 10 CGPA</small>
                </span>
              </article>
              <article className="timeline-item">
                <span className="timeline-period">2022 — 2024</span>
                <h4>Intermediate · MPC</h4>
                <p>
                  Krishna Reddy Siddartha Junior College
                  <br />
                  Madanapalle, Andhra Pradesh
                </p>
                <span className="academic-score">
                  98<small>%</small>
                </span>
              </article>
            </div>
          </div>
          <div data-reveal>
            <div className="column-title">
              <Icon name="fas fa-seedling" />
              <h3>Experience & contribution</h3>
              <span>01—03</span>
            </div>
            <div className="experience-list">
              {experience.map((item, index) => (
                <article key={item.title}>
                  <span className="experience-index">0{index + 1}</span>
                  <div>
                    <p className="experience-meta">{item.subtitle}</p>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                  <Icon name={item.icon} />
                </article>
              ))}
            </div>
          </div>
        </div>
        <div className="credential-heading" id="certifications" data-reveal>
          <div>
            <span className="eyebrow">PROOF OF THE PRACTICE</span>
            <h3>
              Certifications.
              <br />
              <span>Learning, validated.</span>
            </h3>
          </div>
          <span>03 CREDENTIALS ↘</span>
        </div>
        <div className="credentials-grid">
          {certifications.map((cert, index) => (
            <ExternalLink
              href={cert.url}
              className="credential-card"
              key={cert.title}
              data-reveal
              aria-label={`Verify ${cert.title}`}
            >
              <div className="credential-top">
                <Icon name={cert.icon} />
                <span>0{index + 1}</span>
              </div>
              <p>{cert.issuer}</p>
              <h4>{cert.title}</h4>
              <div className="credential-bottom">
                <span>Verify credential</span>
                <Arrow diagonal />
              </div>
            </ExternalLink>
          ))}
        </div>
        <div className="coding-callout" data-reveal>
          <div className="coding-symbol" aria-hidden="true">
            &lt;/&gt;
          </div>
          <div>
            <span className="eyebrow">ONE PROBLEM AT A TIME</span>
            <h3>500+ ways to think a little deeper.</h3>
            <p>
              Arrays, strings, two pointers, sliding window, heaps, stacks,
              queues, and recursion—and the patience to keep trying.
            </p>
          </div>
          <div className="coding-platforms">
            <ExternalLink href={profile.leetcode}>
              LeetCode <Arrow diagonal />
            </ExternalLink>
            <ExternalLink href={profile.codechef}>
              CodeChef <Arrow diagonal />
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false),
    [showForm, setShowForm] = useState(false),
    [emailHref, setEmailHref] = useState(""),
    [formError, setFormError] = useState("");
  const copyTimer = useRef(null);
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setFormError(`You can reach me at ${profile.email}`);
    }
  }
  function compose(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (
      !values.name.trim() ||
      !values.subject.trim() ||
      !values.message.trim()
    ) {
      setFormError("Please add your name, a subject, and a message.");
      return;
    }
    setFormError("");
    const href = buildEmailHref(values);
    setEmailHref(href);
    window.location.href = href;
  }
  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact-top" data-reveal>
          <span className="eyebrow">
            <span className="live-dot" /> THE NEXT CHAPTER
          </span>
          <span>GOOD THINGS START WITH A CONVERSATION ↙</span>
        </div>
        <div className="contact-main" data-reveal>
          <h2 id="contact-title">
            Let's connect.
            <br />
            Explore what's <em>next.</em>
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="contact-orb"
            aria-label="Email Vamsi Krishna"
          >
            <Arrow diagonal />
            <span>SAY HELLO</span>
          </a>
        </div>
        <div className="contact-email-row" data-reveal>
          <a href={`mailto:${profile.email}`} className="contact-email">
            {profile.email}
          </a>
          <button
            className="copy-email"
            aria-label={copied ? "Email address copied" : "Copy email address"}
            onClick={copyEmail}
          >
            <Icon name={copied ? "fas fa-check" : "far fa-copy"} />
          </button>
          <span className="copy-status" role="status">
            {copied ? "Copied!" : ""}
          </span>
        </div>
        <div className="contact-details-row" data-reveal>
          <p>
            Hiring, collaborating, or exploring new possibilities?
            <br />
            I'd love to hear from you.
          </p>
          <div className="contact-action-grid">
            <a
              href={`tel:${profile.phone}`}
              className="contact-action-card contact-action-phone"
            >
              <span className="contact-action-icon">
                <Icon name="fas fa-phone" />
              </span>
              <span className="contact-action-copy">
                <small>DIRECT CONTACT</small>
                <strong>+91 8688228176</strong>
              </span>
              <Arrow diagonal />
            </a>
            <a
              href={profile.resume}
              download="Vamsi_Krishna_Resume.pdf"
              className="contact-action-card contact-action-resume"
            >
              <span className="contact-action-icon">
                <Icon name="fas fa-file-lines" />
              </span>
              <span className="contact-action-copy">
                <small>EXPERIENCE & SKILLS</small>
                <strong>Download résumé</strong>
              </span>
              <Icon name="fas fa-arrow-down" />
            </a>
            <button
              className="contact-action-card contact-action-message"
              onClick={() => setShowForm((value) => !value)}
              aria-expanded={showForm}
              aria-controls="message-form"
            >
              <span className="contact-action-icon">
                <Icon name="far fa-envelope" />
              </span>
              <span className="contact-action-copy">
                <small>START A CONVERSATION</small>
                <strong>
                  {showForm ? "Close message form" : "Compose a message"}
                </strong>
              </span>
              <span className="contact-action-plus" aria-hidden="true">
                {showForm ? "−" : "+"}
              </span>
            </button>
          </div>
        </div>
        <div
          className={`message-form-panel${showForm ? " is-open" : ""}`}
          id="message-form"
          hidden={!showForm}
        >
          <form onSubmit={compose}>
            <div className="form-header">
              <h3>Start a conversation.</h3>
              <p>
                This prepares a draft in your email app. You review and send it.
              </p>
            </div>
            <div className="form-grid">
              <label>
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  placeholder="What should I call you?"
                  maxLength="100"
                  required
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  maxLength="254"
                  required
                />
              </label>
            </div>
            <label>
              What's on your mind?
              <input
                name="subject"
                placeholder="A project, an opportunity, a hello…"
                maxLength="200"
                required
              />
            </label>
            <label>
              Your message
              <textarea
                name="message"
                placeholder="Tell me a little about it."
                maxLength="5000"
                rows="4"
                required
              />
            </label>
            <button className="button button-primary" type="submit">
              Create email draft <Arrow diagonal />
            </button>
            <p className="form-status" role="status">
              {formError ||
                (emailHref && (
                  <>
                    Your draft is ready. <a href={emailHref}>Open it again</a>{" "}
                    if your mail app did not launch.
                  </>
                ))}
            </p>
          </form>
        </div>
        {!showForm && formError && (
          <p className="form-status" role="status">
            {formError}
          </p>
        )}
      </div>
    </section>
  );
}

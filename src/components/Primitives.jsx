import React from "react";

export function Arrow({ diagonal = false, ...props }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      {diagonal ? (
        <path d="M5 19 19 5M5 5h14v14" />
      ) : (
        <path d="M4 12h16m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}

export function Icon({ name, ...props }) {
  return <i className={name} aria-hidden="true" {...props} />;
}

export function ExternalLink({ children, ...props }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  accent,
  children,
  id,
}) {
  return (
    <div className="section-heading" data-reveal>
      <div className="eyebrow">
        <span className="section-number">{number}</span>
        {eyebrow}
      </div>
      <div className="heading-row">
        <h2 id={id}>
          {title}
          {accent && (
            <>
              <br />
              <em>{accent}</em>
            </>
          )}
        </h2>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}

export function SocialLinks({ labels = false }) {
  const links = [
    ["GitHub", "fab fa-github", "https://github.com/vamsi313"],
    [
      "LinkedIn",
      "fab fa-linkedin-in",
      "https://linkedin.com/in/vamsi-krishna-gajjela-173477365",
    ],
    ["LeetCode", "fas fa-code", "https://leetcode.com/u/kl2400030313/"],
    [
      "Instagram",
      "fab fa-instagram",
      "https://www.instagram.com/stories_by_bobby/",
    ],
  ];
  return (
    <div className={`social-links${labels ? " with-labels" : ""}`}>
      {links.map(([label, icon, href]) => (
        <ExternalLink href={href} key={label} aria-label={label}>
          <Icon name={icon} />
          {labels && <span>{label}</span>}
          {labels && <Arrow diagonal />}
        </ExternalLink>
      ))}
    </div>
  );
}

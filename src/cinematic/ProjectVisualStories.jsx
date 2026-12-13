import React from "react";
import { Arrow, Icon } from "../components/Primitives.jsx";
import japaDashboard from "../assets/project-visuals/japa-dashboard.png";
import yatraCover from "../assets/project-visuals/yatraguard-cover.png";
import campusCover from "../assets/project-visuals/campusfind-cover.png";
import careerCover from "../assets/project-visuals/career-gateway-cover.png";
import quickLinkCover from "../assets/project-visuals/quicklink-cover.png";
import "./project-visual-stories.css";

export function JapaPreview() {
  return (
    <div className="product-preview japa-story">
      <div className="story-topline">
        <span><i /> JAPA TRACK / THE ACTUAL DASHBOARD</span>
        <Icon name="fas fa-chart-line" />
      </div>
      <a className="japa-dashboard-link" href={japaDashboard} target="_blank" rel="noopener noreferrer" aria-label="Expand Japa Track dashboard screenshot in a new tab">
        <img src={japaDashboard} alt="Japa Track's Hari Nama Japa Yagna dashboard, with university and date filters, a statistics report download, and the collective chanting campaign progress" width="1917" height="873" decoding="async" />
        <span className="dashboard-expand"><Icon name="fas fa-expand" /> Expand dashboard <Arrow diagonal /></span>
      </a>
      <div className="japa-story-caption">
        <div><span className="story-eyebrow">ISKCON VIJAYAWADA</span><h4>One community.<br /><em>A shared chanting journey.</em></h4></div>
        <p>Hare Krishna maha-mantra tracking across KLU, VIT, SRM AP and participating universities.</p>
      </div>
      <div className="japa-story-features" aria-label="Dashboard features">
        <span><Icon name="fas fa-university" /> University insights</span>
        <span><Icon name="fas fa-calendar-days" /> Daily progress</span>
        <span><Icon name="fas fa-file-pdf" /> PDF reports</span>
      </div>
      <p className="story-snapshot-note">Owner-provided product screenshot · figures reflect the captured view.</p>
    </div>
  );
}

const projectArtwork = {
  quicklink: {
    image: quickLinkCover,
    title: "QuickLink",
    caption: "URL shortening & link management",
    accent: "#b28aff",
    alt: "QuickLink project artwork with the headline Long story. Short link., a URL-shortening interface on a laptop, and Spring Boot, React and Redis branding",
  },
  "yatra-guard": {
    image: yatraCover,
    title: "YatraGuard",
    caption: "AI-assisted pilgrimage safety",
    accent: "#edbd51",
    alt: "YatraGuard concept artwork showing Tirumala, crowd-awareness ideas, alerts and a pilgrim mobile interface",
  },
  campusfind: {
    image: campusCover,
    title: "CampusFind",
    caption: "Campus lost & found",
    accent: "#59e1be",
    alt: "CampusFind project artwork with KL University, a student, and desktop and mobile lost-and-found interface concepts",
  },
  "career-gateway": {
    image: careerCover,
    title: "Career Gateway",
    caption: "Career exploration & learning",
    accent: "#bb91f6",
    alt: "Career Gateway project artwork showing a laptop with career learning paths and Java, React and Python interests",
  },
};

export function ProjectArtwork({ projectId }) {
  const artwork = projectArtwork[projectId];
  return (
    <figure
      className="product-preview project-artwork"
      style={{ "--artwork-accent": artwork.accent }}
    >
      <div className="project-artwork-image">
        <img
          src={artwork.image}
          alt={artwork.alt}
          width="1774"
          height="887"
          decoding="async"
        />
      </div>
      <figcaption className="project-artwork-caption">
        <div><span>{artwork.title}</span><p>{artwork.caption}</p></div>
      </figcaption>
    </figure>
  );
}

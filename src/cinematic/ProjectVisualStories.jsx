import React, { useState } from "react";
import { Arrow, Icon } from "../components/Primitives.jsx";
import japaDashboard from "../assets/project-visuals/japa-dashboard.png";
import tirumala from "../assets/project-visuals/yatra-tirumala.jpg";
import varanasi from "../assets/project-visuals/yatra-varanasi.jpg";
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

const destinations = [
  { name: "Tirumala", region: "ANDHRA PRADESH, INDIA", image: tirumala, alt: "Tirumala temple entrance, pilgrimage courtyard and surrounding hills" },
  { name: "Varanasi", region: "UTTAR PRADESH, INDIA", image: varanasi, alt: "Varanasi's riverside ghats, temple buildings and boats on the Ganges" },
];
const features = [
  { label: "Crowd awareness", icon: "fas fa-route", title: "Awareness before escalation.", text: "Crowd-density views and alternative-route workflows designed to help pilgrims and authorities understand congestion." },
  { label: "Family coordination", icon: "fas fa-user-group", title: "Keep the journey connected.", text: "Family coordination brings a shared point of reference to busy pilgrimage destinations and large gatherings." },
  { label: "SOS support", icon: "fas fa-shield-halved", title: "A clearer path to assistance.", text: "Emergency SOS workflows connect the pilgrim experience with authority-side coordination when help is needed." },
];

export function YatraPreview() {
  const [destinationIndex, setDestinationIndex] = useState(0);
  const [featureIndex, setFeatureIndex] = useState(0);
  const destination = destinations[destinationIndex];
  const feature = features[featureIndex];
  return (
    <div className="product-preview yatra-story">
      <div className="yatra-photo-scene">
        <img key={destination.name} className="yatra-destination-photo" src={destination.image} alt={destination.alt} width={destinationIndex ? "699" : "1024"} height={destinationIndex ? "438" : "576"} decoding="async" />
        <div className="yatra-photo-shade" aria-hidden="true" />
        <div className="yatra-photo-top"><span><Icon name="fas fa-shield-halved" /> YatraGuard</span><b>PILGRIMAGE SAFETY / PROTOTYPE</b></div>
        <div className="yatra-destination-switch" role="group" aria-label="YatraGuard destination photographs">
          {destinations.map((item, index) => <button key={item.name} aria-pressed={destinationIndex === index} onClick={() => setDestinationIndex(index)}>{item.name}<Arrow diagonal /></button>)}
        </div>
        <div className="yatra-photo-title"><span className="story-eyebrow"><Icon name="fas fa-location-dot" /> {destination.region}</span><h4 key={destination.name}>{destination.name}<span>.</span></h4><p>Sacred journeys. Safer possibilities.</p></div>
        <span className="yatra-photo-count">0{destinationIndex + 1} <i /> 02</span>
      </div>
      <div className="yatra-feature-switch" role="group" aria-label="Explore YatraGuard features">
        {features.map((item, index) => <button key={item.label} aria-pressed={featureIndex === index} onClick={() => setFeatureIndex(index)}><Icon name={item.icon} /><span>{item.label}</span></button>)}
      </div>
      <div className="yatra-story-description" aria-live="polite"><div><span className="story-eyebrow">THE INTENT / 0{featureIndex + 1}</span><h5>{feature.title}</h5></div><p>{feature.text}</p></div>
      <p className="story-snapshot-note">Designed for contexts including Tirumala & Kumbh Mela · prototype, not live safety telemetry.</p>
    </div>
  );
}

import React from 'react';
import { icons, stats } from '../data';

// Renders **bold** segments inside the intro line
const withBold = (text) => {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
};

const Hero = ({ personalInfo, onDownloadResume, onEmail, onLinkedIn }) => {
  const DownloadIcon = icons.download;
  const EmailIcon = icons.email;
  const LinkedinIcon = icons.linkedin;

  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="status"><span className="dot" />{personalInfo.status}</span>
            <h1 className="name">{personalInfo.name}</h1>
            <p className="role">{personalInfo.title}</p>
            <p className="lede">{withBold(personalInfo.description)}</p>
            <div className="actions">
              <a className="btn btn-primary resume" href={process.env.PUBLIC_URL + personalInfo.resume} download onClick={onDownloadResume}>
                <DownloadIcon /> Resume
              </a>
              <a className="btn btn-ghost" href={`mailto:${personalInfo.email}`} onClick={onEmail}>
                <EmailIcon /> Email
              </a>
              <a className="btn btn-ghost" href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" onClick={onLinkedIn}>
                <LinkedinIcon /> LinkedIn
              </a>
            </div>
          </div>
          <div className="portrait">
            <div className="glow" />
            <img src={process.env.PUBLIC_URL + personalInfo.image} alt={personalInfo.name} />
            <div className="badge"><img src={process.env.PUBLIC_URL + '/quince.png'} alt="" />Product Catalog team</div>
          </div>
        </div>
        <div className="proof">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="fig">{s.value}</div>
              <div className="cap">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Hero;

import React from 'react';
import { icons } from '../data';

const Contact = ({ personalInfo, onEmail, onLinkedIn }) => {
  const LinkedinIcon = icons.linkedin;
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Let's talk</h2>
        <p>I'm a backend engineer at Quince, working on product catalog. If you want to talk distributed systems, or just say hello, email is the fastest way to reach me.</p>
        <div className="actions">
          <a className="btn btn-primary" href={`mailto:${personalInfo.email}`} onClick={onEmail}>{personalInfo.email}</a>
          <a className="btn btn-ghost" href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" onClick={onLinkedIn}><LinkedinIcon /> LinkedIn</a>
        </div>
        <div className="foot">
          <span>© {new Date().getFullYear()} {personalInfo.name}</span>
          <span>{personalInfo.location}</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;

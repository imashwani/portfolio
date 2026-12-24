import React, { useEffect } from 'react';
import './App.css';
import {
  initGA,
  trackPageView,
  trackEmailClick,
  trackSocialClick,
  trackDownload
} from './analytics';
import { config } from './config';
import { personalInfo, stats, experiences, skills, education } from './data';
import Nav from './components/Nav';
import Hero from './components/Hero';
import SystemMap from './components/SystemMap';
import CaseStudies from './components/CaseStudies';
import Experience from './components/Experience';
import Stack from './components/Stack';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    if (config.ENABLE_ANALYTICS && config.GA_TRACKING_ID !== 'G-7Z52HLG2DM') {
      initGA(config.GA_TRACKING_ID);
      trackPageView(window.location.pathname, config.SITE_NAME);
    }
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return undefined;
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reveal on scroll: only elements that start below the fold
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const targets = Array.from(document.querySelectorAll('.reveal')).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92
    );
    targets.forEach((el) => el.classList.add('pre'));
    if (!targets.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            entry.target.classList.remove('pre');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const onResume = () => trackDownload('Ashwani_Prasad_Resume.pdf');
  const onEmail = () => trackEmailClick();
  const onLinkedIn = () => trackSocialClick('LinkedIn', personalInfo.linkedIn);

  return (
    <div className="App">
      <a className="skip" href="#main">Skip to content</a>
      <Nav name={personalInfo.name} resume={personalInfo.resume} onResume={onResume} />
      <Hero
        personalInfo={personalInfo}
        stats={stats}
        onDownloadResume={onResume}
        onEmail={onEmail}
        onLinkedIn={onLinkedIn}
      />
      <main id="main">
        <SystemMap />
        <CaseStudies />
        <Experience experiences={experiences} />
        <Stack skills={skills} />
        <Education education={education} />
      </main>
      <Contact personalInfo={personalInfo} onEmail={onEmail} onLinkedIn={onLinkedIn} />
    </div>
  );
}

export default App;

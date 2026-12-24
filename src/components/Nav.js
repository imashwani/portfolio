import React from 'react';

const Nav = ({ name, resume, onResume }) => {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="brand" href="#top">
          <span className="mark">AP</span>
          {name}
        </a>
        <div className="nav-links">
          <a href="#system">System</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
          <a className="nav-cta" href={process.env.PUBLIC_URL + resume} download onClick={onResume}>Resume</a>
        </div>
      </div>
      <div className="progress" id="scroll-progress" />
    </nav>
  );
};

export default Nav;

import React from 'react';

const Experience = ({ experiences }) => {
  return (
    <section id="experience" className="wrap">
      <div className="sec-head">
        <h2>Experience</h2>
        <div className="rule" />
      </div>
      <div className="timeline">
        {experiences.map((job) => (
          <div className={'job reveal' + (job.current ? ' now' : '')} key={job.id}>
            <div className="job-top">
              <img
                className={'logo' + (job.logoStyle ? ' ' + job.logoStyle : '')}
                src={process.env.PUBLIC_URL + job.logo}
                alt={job.company}
              />
              <div>
                <h3 className="job-title">
                  {job.company}
                  {job.companyNote ? <span className="co-note"> {job.companyNote}</span> : null}
                </h3>
                <div className="job-role">{job.position}</div>
              </div>
              <div className="job-when">{job.duration}<br />{job.location}</div>
            </div>
            <div className="job-focus">{job.focus}</div>
            <p>{job.description}</p>
            {job.metrics.length > 0 && (
              <div className="metrics">
                {job.metrics.map((m) => (
                  <span key={m.label}><b>{m.value}</b>{m.label}</span>
                ))}
              </div>
            )}
            {job.techStack.length > 0 && <p className="stack">{job.techStack.join(' · ')}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

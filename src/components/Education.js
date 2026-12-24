import React from 'react';

const Education = ({ education }) => {
  return (
    <section id="education" className="wrap">
      <div className="sec-head">
        <h2>Education</h2>
        <div className="rule" />
      </div>
      <div className="edu">
        <div>
          <h3>{education.institution}</h3>
          <div className="deg">{education.degree}</div>
        </div>
        <div className="meta">{education.duration}<br />{education.gpa}</div>
      </div>
    </section>
  );
};

export default Education;

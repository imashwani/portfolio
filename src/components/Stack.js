import React from 'react';

const Stack = ({ skills }) => {
  return (
    <section id="stack" className="wrap">
      <div className="sec-head">
        <h2>Technical stack</h2>
        <div className="rule" />
      </div>
      <div className="stack-grid reveal">
        {skills.map((group) => (
          <div className="stack-col" key={group.id}>
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stack;

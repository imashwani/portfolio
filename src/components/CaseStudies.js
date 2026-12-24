import React from 'react';
import { cases } from '../systems';

const CaseStudies = () => {
  return (
    <section id="work" className="wrap">
      <div className="sec-head">
        <h2>Selected work</h2>
        <div className="rule" />
      </div>
      <p className="sec-note">Three systems, written up the way I would explain them to another engineer.</p>

      <div className="cases">
        {cases.map((c) => (
          <article className="case reveal" id={c.id} key={c.id}>
            <header className="case-head">
              <div className="case-num">{c.num}</div>
              <div className="case-head-main">
                <div className="case-kicker">{c.kicker}</div>
                <h3>{c.title}</h3>
                <p className="case-summary">{c.summary}</p>
              </div>
              <div className="case-figs">
                {c.figures.map((f) => (
                  <div key={f.label}>
                    <div className="fig">{f.value}</div>
                    <div className="cap">{f.label}</div>
                  </div>
                ))}
              </div>
            </header>

            <div className="case-body">
              {c.blocks.map((b) => (
                <div className="case-block" key={b.h}>
                  <h4>{b.h}</h4>
                  <p>{b.p}</p>
                </div>
              ))}
            </div>

            <footer className="case-foot">
              <div className="case-stack">{c.stack.join(' · ')}</div>
              <a className="case-link" href={c.link}>See it in the map<span aria-hidden="true"> →</span></a>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;

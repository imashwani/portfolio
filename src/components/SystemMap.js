import React, { useEffect, useRef, useState } from 'react';
import { systems } from '../systems';

// Interactive map of the two systems he actually built. Click a stage to read
// what it does. State is linkable: #system-gateway or #gw-rate-limit etc.
const SystemMap = () => {
  const [activeSystem, setActiveSystem] = useState(systems[0].id);
  const [activeStage, setActiveStage] = useState(systems[0].stages[0].id);
  const [counted, setCounted] = useState(false);
  const rootRef = useRef(null);

  const system = systems.find((s) => s.id === activeSystem) || systems[0];
  const stage = system.stages.find((s) => s.id === activeStage) || system.stages[0];

  // Deep link + count-up once the map is in view
  useEffect(() => {
    const hash = (window.location.hash || '').replace('#', '');
    if (!hash) return;
    const byStage = systems.flatMap((s) => s.stages.map((st) => ({ sys: s.id, stage: st.id })));
    const hit = byStage.find((x) => x.stage === hash);
    if (hit) {
      setActiveSystem(hit.sys);
      setActiveStage(hit.stage);
    } else if (systems.some((s) => s.id === hash)) {
      setActiveSystem(hash);
      setActiveStage(systems.find((s) => s.id === hash).stages[0].id);
    }
  }, []);

  useEffect(() => {
    if (counted || !rootRef.current || !('IntersectionObserver' in window)) {
      if (!('IntersectionObserver' in window)) setCounted(true);
      return undefined;
    }
    const el = rootRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setCounted(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [counted]);

  const pickSystem = (id) => {
    const next = systems.find((s) => s.id === id);
    setActiveSystem(id);
    setActiveStage(next.stages[0].id);
  };

  const currentIndex = system.stages.findIndex((s) => s.id === stage.id);

  return (
    <section id="system" className="wrap" ref={rootRef}>
      <div className="sec-head">
        <h2>How it works</h2>
        <div className="rule" />
        <span className="idx">Interactive</span>
      </div>
      <p className="sec-note">Two systems, stage by stage. Pick a system, then click any stage to see what it does and what it moved.</p>

      <div className={'sysmap' + (counted ? ' live' : '')}>
        <div className="sys-tabs" role="tablist" aria-label="Choose a system">
          {systems.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === activeSystem}
              className={'sys-tab' + (s.id === activeSystem ? ' on' : '')}
              onClick={() => pickSystem(s.id)}
            >
              <span className="sys-tab-name">{s.label}</span>
              <span className="sys-tab-kicker">{s.kicker}</span>
            </button>
          ))}
        </div>

        <p className="sys-blurb">{system.blurb}</p>

        <div className="rail-wrap">
          <div className="rail" style={{ '--n': system.stages.length }}>
            <div className="rail-track" aria-hidden="true">
              <span className="rail-pulse" />
            </div>
            {system.stages.map((st, i) => (
              <button
                key={st.id}
                className={
                  'stage' +
                  (st.id === stage.id ? ' on' : '') +
                  (i < currentIndex ? ' past' : '')
                }
                aria-pressed={st.id === stage.id}
                onClick={() => setActiveStage(st.id)}
              >
                <span className="stage-dot" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="stage-name">{st.name}</span>
                <span className="stage-sub">{st.sub}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="stage-detail" aria-live="polite">
          <div className="stage-detail-main">
            <div className="stage-kicker">{system.label} · step {currentIndex + 1} of {system.stages.length}</div>
            <h3>{stage.name} <span>{stage.sub}</span></h3>
            <p>{stage.note}</p>
            <div className="stage-tags">
              {stage.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
          <div className="stage-metric">
            <div className="stage-metric-value">{stage.metric.value}</div>
            <div className="stage-metric-label">{stage.metric.label}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemMap;

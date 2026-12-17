import React, { useState } from 'react';
import { BookMarked, Sigma, ListChecks } from 'lucide-react';
import { SIBLING_TOPICS } from '../data/siblings';
import MathText, { MathBlock } from './MathText';

export default function SiblingsView() {
  const [topicId, setTopicId] = useState(SIBLING_TOPICS[0].id);
  const topic = SIBLING_TOPICS.find((t) => t.id === topicId) || SIBLING_TOPICS[0];

  return (
    <div className="page-container">
      <div className="task-banner" style={{ borderLeftColor: topic.accent }}>
        <div className="task-banner-top">
          <div>
            <div className="task-banner-eyebrow">SIBLING TOPICS · СМЕЖНЫЕ ТЕМЫ ИЗ ЛЕКЦИЙ</div>
            <h1>Дополнительные разделы (не в нулёвке № 0)</h1>
            <p className="task-banner-ru">
              Темы из слайдов Мадины Каламан и прошлых квизов/мидтермов: ОДУ 1-го порядка, вариация постоянных, системы ОДУ, Тейлор/Маклорен, полярные 1D-интегралы и криволинейные интегралы 1-го рода.
            </p>
          </div>
        </div>

        <div className="tab-bar gp-tabs">
          {SIBLING_TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`tab-btn ${topicId === t.id ? 'active' : ''}`}
              onClick={() => setTopicId(t.id)}
            >
              <BookMarked size={15} />
              <span>{t.shortTitle}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="theory-stack">
        <div className="theory-overview">
          <div className="badge badge-source" style={{ display: 'inline-block', marginBottom: 8 }}>
            {topic.badge}
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: 20 }}>{topic.title}</h2>
          <MathText text={topic.overviewRu} />
        </div>

        <section className="theory-card">
          <h2><Sigma size={19} /> Формулы и правила</h2>
          <div className="formulas-grid">
            {topic.formulas.map((f, i) => (
              <div key={i} className="formula-item">
                <div className="formula-names">
                  <strong>{f.nameEn}</strong>
                  <span><MathText text={f.nameRu} /></span>
                </div>
                <MathBlock latex={f.latex} />
                {f.noteRu && (
                  <p className="formula-note"><MathText text={f.noteRu} /></p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="theory-card">
          <h2><ListChecks size={19} /> Разобранные примеры из лекций / мидтермов</h2>
          <div className="gp-stack">
            {topic.examples.map((ex, ei) => (
              <div key={ei} className="solution-box" style={{ marginTop: 0 }}>
                <div className="solution-header">
                  <MathText text={ex.title} />
                </div>
                <div className="solution-steps">
                  {ex.steps.map((st, si) => (
                    <div key={si} className="solution-step">
                      <div className="step-title">
                        <span className="step-num">{si + 1}</span>
                        <MathText text={st.t} />
                      </div>
                      <div className="step-body">
                        <MathBlock latex={st.m} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

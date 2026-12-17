import React, { useState } from 'react';
import { GitBranch, RotateCcw, ArrowRight, Compass, Network } from 'lucide-react';
import { DECISION_TREES } from '../data/trees';
import MathText, { MathBlock } from './MathText';

export default function DecisionTreesView({ onOpenTask }) {
  const [treeIdx, setTreeIdx] = useState(0);
  const [viewMode, setViewMode] = useState('walker'); // 'walker' | 'treemap'
  const tree = DECISION_TREES[treeIdx];

  const [curNodeId, setCurNodeId] = useState(tree.startNodeId);
  const [trail, setTrail] = useState([]);
  const [result, setResult] = useState(null);

  const selectTree = (idx) => {
    const next = DECISION_TREES[idx];
    setTreeIdx(idx);
    setCurNodeId(next.startNodeId);
    setTrail([]);
    setResult(null);
  };

  const resetWalk = () => {
    setCurNodeId(tree.startNodeId);
    setTrail([]);
    setResult(null);
  };

  const handleChoice = (ch) => {
    const node = tree.nodes[curNodeId];
    setTrail((prev) => [...prev, { q: node.question, choice: ch.label }]);
    if (ch.result) {
      setResult(ch.result);
    } else if (ch.nextId) {
      setCurNodeId(ch.nextId);
    }
  };

  const activeNode = tree.nodes[curNodeId];

  return (
    <div className="page-container">
      <div className="task-banner" style={{ borderLeftColor: '#6366f1' }}>
        <div className="task-banner-top">
          <div>
            <div className="task-banner-eyebrow">DECISION TREES · ТРИМАП И РАЗВЕТВЛЕНИЯ</div>
            <h1>Деревья решений по всем типам задач</h1>
            <p className="task-banner-ru">
              Выбери тему и пройди ветвление по шагам — или включи полный режим «Тримап», чтобы увидеть сразу все развилки на одном экране.
            </p>
          </div>
          <div className="tree-mode-switch">
            <button
              type="button"
              className={`filter-pill ${viewMode === 'walker' ? 'active' : ''}`}
              onClick={() => setViewMode('walker')}
            >
              <Compass size={14} /> Интерактивный навигатор
            </button>
            <button
              type="button"
              className={`filter-pill ${viewMode === 'treemap' ? 'active' : ''}`}
              onClick={() => setViewMode('treemap')}
            >
              <Network size={14} /> Полное дерево (Treemap)
            </button>
          </div>
        </div>

        <div className="tab-bar gp-tabs">
          {DECISION_TREES.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className={`tab-btn ${treeIdx === i ? 'active' : ''}`}
              onClick={() => selectTree(i)}
            >
              <GitBranch size={15} />
              <span>{t.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="gp-stack">
        <div className="theory-card">
          <div className="roadmap-top-row" style={{ marginBottom: 10 }}>
            <div>
              <h2 style={{ marginBottom: 4 }}>{tree.title}</h2>
              <div className="gp-small">{tree.subtitle}</div>
            </div>
            {onOpenTask && tree.taskRef && (
              <button
                type="button"
                className="outline-btn small"
                onClick={() => onOpenTask(tree.taskRef, 'practice')}
              >
                <span>К задачам Task {tree.taskRef}</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>

          {viewMode === 'walker' ? (
            <div className="tree-walker">
              {trail.length > 0 && (
                <div className="tree-trail">
                  {trail.map((item, idx) => (
                    <div key={idx} className="tree-trail-item">
                      <strong>Шаг {idx + 1}: </strong>
                      <MathText text={item.q} /> → <strong><MathText text={item.choice} /></strong>
                    </div>
                  ))}
                </div>
              )}

              {result ? (
                <div className="tree-result-card">
                  <h3 style={{ margin: '0 0 8px', color: 'var(--emerald)' }}>
                    <MathText text={result.title} />
                  </h3>
                  <MathBlock latex={result.formula} />
                  <p style={{ margin: '10px 0 14px', fontSize: 14 }}>
                    <MathText text={result.explanation} />
                  </p>
                  <button type="button" className="primary-btn small" onClick={resetWalk}>
                    <RotateCcw size={14} /> Пройти дерево заново
                  </button>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>
                    <MathText text={activeNode.question} />
                  </div>
                  <div className="tree-choice-row">
                    {activeNode.choices.map((ch, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className="tree-choice-btn"
                        onClick={() => handleChoice(ch)}
                      >
                        <MathText text={ch.label} />
                      </button>
                    ))}
                  </div>
                  {trail.length > 0 && (
                    <div style={{ marginTop: 12 }}>
                      <button type="button" className="ghost-btn small" onClick={resetWalk}>
                        <RotateCcw size={14} /> Сбросить
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="tree-view">
              {tree.branches.map((b, i) => (
                <div key={i} className="tree-branch">
                  <div className="tree-branch-q"><MathText text={b.q} /></div>
                  <div className="tree-branch-outcomes">
                    <div className="tree-yes-box">
                      <div className="tree-tag text-emerald">Основная ветвь (ДА)</div>
                      <div><MathText text={b.yes} /></div>
                    </div>
                    <div className="tree-no-box">
                      <div className="tree-tag" style={{ color: 'var(--accent)' }}>Альтернатива / Замечание</div>
                      <div><MathText text={b.no} /></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

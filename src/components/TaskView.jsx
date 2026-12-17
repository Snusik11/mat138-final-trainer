import React, { useState, useMemo } from 'react';
import { BookOpen, Layers, AlertTriangle, ListOrdered, Sigma, GitBranch, Zap, ArrowRight } from 'lucide-react';
import { TASKS_DATA } from '../data';
import MathText, { MathBlock } from './MathText';
import ProblemCard from './ProblemCard';

export default function TaskView({
  taskNum,
  initialTab = 'theory',
  solvedIds,
  onToggleSolved,
  taskStatuses,
  onChangeStatus,
  onOpenTrees,
}) {
  const [tab, setTab] = useState(initialTab);
  const [tierFilter, setTierFilter] = useState('all');
  const [variationFilter, setVariationFilter] = useState('all');

  const task = TASKS_DATA[taskNum];
  const { theory, problems } = task;

  const variationsList = useMemo(() => {
    const set = new Set(problems.map((p) => p.variation));
    return ['all', ...Array.from(set)];
  }, [problems]);

  const filteredProblems = useMemo(() => {
    return problems.filter((p) => {
      if (tierFilter === 'variant0' && !p.isVariant0) return false;
      if (tierFilter === 'core' && p.tier !== 'core') return false;
      if (tierFilter === 'hard' && p.tier !== 'hard') return false;
      if (tierFilter === 'unsolved' && solvedIds.includes(p.id)) return false;
      if (tierFilter === 'solved' && !solvedIds.includes(p.id)) return false;
      if (variationFilter !== 'all' && p.variation !== variationFilter) return false;
      return true;
    });
  }, [problems, tierFilter, variationFilter, solvedIds]);

  const solvedCount = problems.filter((p) => solvedIds.includes(p.id)).length;
  const currentStatus = taskStatuses[taskNum] || 'not_started';

  return (
    <div className="page-container">
      <div className="task-banner" style={{ borderLeftColor: task.accent }}>
        <div className="task-banner-top">
          <div>
            <div className="task-banner-eyebrow">
              FINAL TASK {taskNum} · {task.points} POINTS · {task.sourceRef}
            </div>
            <h1>{task.titleEn}</h1>
            <p className="task-banner-ru">{task.titleRu}</p>
            <div className="roadmap-split-pills">
              <span className="split-pill"><strong>80% база:</strong> <MathText text={task.examWeight80} /></span>
              <span className="split-pill"><strong>20% усложнения:</strong> <MathText text={task.examWeight20} /></span>
            </div>
          </div>

          <div className="task-banner-right">
            <div className="status-pills">
              {[
                { id: 'not_started', label: 'Не начато' },
                { id: 'in_progress', label: 'В процессе' },
                { id: 'mastered', label: 'Освоено' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`status-pill ${currentStatus === s.id ? `active-${s.id}` : ''}`}
                  onClick={() => onChangeStatus(taskNum, s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="task-solved-counter">
              Решено задач: <strong>{solvedCount} / {problems.length}</strong>
            </div>
          </div>
        </div>

        <div className="tab-bar">
          <button
            type="button"
            className={`tab-btn ${tab === 'theory' ? 'active' : ''}`}
            onClick={() => setTab('theory')}
          >
            <BookOpen size={16} />
            <span>Теория и Алгоритм</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'tree' ? 'active' : ''}`}
            onClick={() => setTab('tree')}
          >
            <GitBranch size={16} />
            <span>Дерево решений</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'practice' ? 'active' : ''}`}
            onClick={() => setTab('practice')}
          >
            <Layers size={16} />
            <span>Практика ({problems.length} задач)</span>
          </button>
        </div>
      </div>

      {tab === 'theory' && (
        <div className="theory-stack">
          <div className="theory-overview">
            <MathText text={theory.overviewRu} />
          </div>

          <section className="theory-card">
            <h2><Sigma size={19} /> Ключевые формулы и обозначения</h2>
            <div className="formulas-grid">
              {theory.formulas.map((f, i) => (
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
            <h2><ListOrdered size={19} /> Подробный алгоритм решения (шаг за шагом)</h2>
            <div className="algo-list">
              {theory.algorithm.map((a, idx) => (
                <div key={idx} className="algo-step">
                  <div className="algo-num">{idx + 1}</div>
                  <div className="algo-content">
                    <h3><MathText text={a.title} /></h3>
                    <p><MathText text={a.detailRu} /></p>
                    {a.example && (
                      <div className="algo-example">
                        <span className="algo-example-label">Пример:</span>
                        <MathText text={a.example} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {theory.complications20 && theory.complications20.length > 0 && (
            <section className="theory-card">
              <h2><Zap size={19} /> Усложнения 20%: к чему быть готовым на файнале</h2>
              <div className="complication-grid">
                {theory.complications20.map((c, idx) => (
                  <div key={idx} className="complication-card">
                    <h3><MathText text={c.title} /></h3>
                    <div className="complication-trigger">
                      <strong>Признак: </strong><MathText text={c.trigger} />
                    </div>
                    <div className="complication-how">
                      <strong>Как решать: </strong><MathText text={c.howToHandle} />
                    </div>
                    {c.miniExample && (
                      <div className="algo-example">
                        <span className="algo-example-label">Образец:</span>
                        <MathText text={c.miniExample} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="theory-card traps-card">
            <h2><AlertTriangle size={19} /> Типичные ошибки и ловушки</h2>
            <div className="traps-list">
              {theory.traps.map((t, i) => (
                <div key={i} className="trap-item">
                  <h3><MathText text={t.title} /></h3>
                  <p><MathText text={t.detailRu} /></p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'tree' && (
        <div className="theory-stack">
          <section className="theory-card">
            <h2><GitBranch size={19} /> Ветвления алгоритма для Task {taskNum}</h2>
            <p className="gp-small">
              Проверяй условия сверху вниз — дерево показывает, какой именно путь выбрать в зависимости от вида задачи (80% база vs 20% усложнение).
            </p>
            <div className="tree-view" style={{ marginTop: 14 }}>
              {(theory.decisionTree || []).map((b, i) => (
                <div key={i} className="tree-branch">
                  <div className="tree-branch-q"><MathText text={b.question} /></div>
                  <div className="tree-branch-outcomes">
                    <div className="tree-yes-box">
                      <div className="tree-tag text-emerald">Если ДА</div>
                      <div><MathText text={b.yesAction} /></div>
                    </div>
                    <div className="tree-no-box">
                      <div className="tree-tag" style={{ color: 'var(--accent)' }}>Если НЕТ</div>
                      <div><MathText text={b.noNext} /></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {onOpenTrees && (
              <div style={{ marginTop: 16 }}>
                <button type="button" className="primary-btn" onClick={onOpenTrees}>
                  <span>Открыть интерактивный навигатор деревьев решений</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {tab === 'practice' && (
        <div>
          <div className="filter-bar">
            <div className="filter-group">
              {[
                { id: 'all', label: `Все (${problems.length})` },
                { id: 'variant0', label: 'Variant 0' },
                { id: 'core', label: 'Core 80%' },
                { id: 'hard', label: 'Hard +20%' },
                { id: 'unsolved', label: 'Нерешённые' },
                { id: 'solved', label: 'Решённые' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`filter-pill ${tierFilter === f.id ? 'active' : ''}`}
                  onClick={() => setTierFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="filter-group">
              <label className="select-label">
                Вариация:
                <select value={variationFilter} onChange={(e) => setVariationFilter(e.target.value)}>
                  {variationsList.map((v) => (
                    <option key={v} value={v}>
                      {v === 'all' ? 'Все вариации' : v}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {filteredProblems.length === 0 ? (
            <div className="empty-state">
              По выбранным фильтрам задач нет. Попробуйте сбросить фильтр.
            </div>
          ) : (
            <div className="problems-list">
              {filteredProblems.map((p, idx) => (
                <ProblemCard
                  key={p.id}
                  problem={p}
                  indexLabel={`#${idx + 1}`}
                  isSolved={solvedIds.includes(p.id)}
                  onToggleSolved={onToggleSolved}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

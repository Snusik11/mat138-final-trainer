import React, { useState } from 'react';
import { ArrowRight, CheckSquare, ChevronDown, ChevronUp, Award, Sparkles, RotateCcw, Layers } from 'lucide-react';
import { TASKS_DATA, ROADMAP_PHASES, VARIANT_0_PROBLEMS } from '../data';
import MathText from './MathText';

export default function RoadmapView({
  solvedIds,
  onToggleSolved,
  taskStatuses,
  onChangeStatus,
  onOpenTask,
  onStartExam,
  onResetProgress,
}) {
  const [expandedTask, setExpandedTask] = useState(null);

  const allProblems = Object.values(TASKS_DATA).flatMap((t) => t.problems);
  const totalCount = allProblems.length;
  const solvedCount = solvedIds.length;
  const pct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  const var0Solved = VARIANT_0_PROBLEMS.filter((p) => p && solvedIds.includes(p.id)).length;
  const hardProblems = allProblems.filter((p) => p.tier === 'hard');
  const hardSolved = hardProblems.filter((p) => solvedIds.includes(p.id)).length;
  const masteredTasks = [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => taskStatuses[n] === 'mastered').length;

  return (
    <div className="page-container">
      <header className="hero-card">
        <div className="hero-top">
          <div>
            <div className="hero-eyebrow">MAT 138 · FINAL EXAM PREPARATION ROADMAP</div>
            <h1>Стратегия подготовки к Final Exam (100 баллов)</h1>
            <p className="hero-desc">
              80% экзамена повторяет сложность Examination Card № 0, а 20% — усложнения (резонанс, кратные корни и комплексные дроби Лапласа, границы рядов, сдвинутые области, период 2l и IBP в рядах Фурье). Иди по фазам ниже — сначала забери гарантированные 50 баллов за векторы и интегралы, затем закрой алгебру ОДУ/рядов и Фурье.
            </p>
          </div>

          <div className="hero-actions">
            <button type="button" className="primary-btn" onClick={() => onStartExam('variant0')}>
              <Sparkles size={16} />
              <span>Пройти Variant 0 (100 pts)</span>
            </button>
            <button type="button" className="outline-btn small" onClick={onResetProgress}>
              <RotateCcw size={14} />
              <span>Сбросить прогресс</span>
            </button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Variant 0 (80% база)</div>
            <div className="stat-value">
              {var0Solved} <span className="stat-total">/ 8</span>
            </div>
            <div className="progress-track small">
              <div className="progress-fill emerald" style={{ width: `${(var0Solved / 8) * 100}%` }} />
            </div>
            <div className="stat-foot">Эталонные 8 задач нулёвки</div>
          </div>

          <div className="stat-card">
            <div className="stat-label">Усложнения (+20%)</div>
            <div className="stat-value">
              {hardSolved} <span className="stat-total">/ {hardProblems.length}</span>
            </div>
            <div className="progress-track small">
              <div className="progress-fill amber" style={{ width: `${Math.round((hardSolved / Math.max(1, hardProblems.length)) * 100)}%` }} />
            </div>
            <div className="stat-foot">Сложные кейсы из лекций и мидтермов</div>
          </div>

          <div className="stat-card">
            <div className="stat-label">Всего решено задач</div>
            <div className="stat-value">
              {solvedCount} <span className="stat-total">/ {totalCount}</span>
            </div>
            <div className="progress-track small">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="stat-foot">{pct}% банка (Рябушко, Thomas, лекции)</div>
          </div>

          <div className="stat-card">
            <div className="stat-label">Освоено тем</div>
            <div className="stat-value">
              {masteredTasks} <span className="stat-total">/ 8</span>
            </div>
            <div className="progress-track small">
              <div className="progress-fill emerald" style={{ width: `${(masteredTasks / 8) * 100}%` }} />
            </div>
            <div className="stat-foot">Отметь «Освоено» после практики</div>
          </div>
        </div>
      </header>

      {ROADMAP_PHASES.map((phase) => (
        <section key={phase.id}>
          <div className="roadmap-phase-header" style={{ borderLeft: `4px solid ${phase.accent}` }}>
            <div>
              <h2><Layers size={18} style={{ color: phase.accent }} /> {phase.title}</h2>
              <div className="section-sub">{phase.summaryRu}</div>
            </div>
            <span className="points-pill">{phase.points} баллов</span>
          </div>

          <div className="roadmap-list">
            {phase.tasks.map((taskNum) => {
              const task = TASKS_DATA[taskNum];
              const taskSolved = task.problems.filter((p) => solvedIds.includes(p.id)).length;
              const taskPct = Math.round((taskSolved / task.problems.length) * 100);
              const status = taskStatuses[taskNum] || 'not_started';
              const isExpanded = expandedTask === taskNum;

              return (
                <div key={taskNum} className="roadmap-card">
                  <div className="roadmap-step-badge" style={{ background: task.accent }}>
                    <span>Task {taskNum}</span>
                    <strong>{task.points} pts</strong>
                  </div>

                  <div className="roadmap-main">
                    <div className="roadmap-top-row">
                      <div>
                        <div className="roadmap-title-row">
                          <h3>{task.titleEn}</h3>
                          <span className="points-pill">
                            <Award size={13} /> ~{task.estimatedMinutes} мин
                          </span>
                        </div>
                        <div className="roadmap-subtitle">
                          {task.titleRu} · <span className="source-ref">{task.sourceRef}</span>
                        </div>
                      </div>

                      <div className="status-pills">
                        {['not_started', 'in_progress', 'mastered'].map((st) => (
                          <button
                            key={st}
                            type="button"
                            className={`status-pill ${status === st ? `active-${st}` : ''}`}
                            onClick={() => onChangeStatus(taskNum, st)}
                          >
                            {st === 'not_started' ? 'Не начато' : st === 'in_progress' ? 'В процессе' : 'Освоено'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <p className="roadmap-rationale"><MathText text={task.roadmapNote} /></p>

                    <div className="roadmap-split-pills" style={{ marginBottom: 10 }}>
                      <span className="split-pill"><strong>80%:</strong> <MathText text={task.examWeight80} /></span>
                      <span className="split-pill"><strong>20%:</strong> <MathText text={task.examWeight20} /></span>
                    </div>

                    <div className="roadmap-progress-row">
                      <div className="progress-track small">
                        <div className="progress-fill" style={{ width: `${taskPct}%`, background: task.accent }} />
                      </div>
                      <span className="roadmap-pct">
                        {taskSolved}/{task.problems.length} решено ({taskPct}%)
                      </span>
                    </div>

                    <div className="roadmap-actions">
                      <button
                        type="button"
                        className="primary-btn small"
                        onClick={() => onOpenTask(taskNum, 'theory')}
                      >
                        <span>Теория и алгоритм</span>
                        <ArrowRight size={14} />
                      </button>
                      <button
                        type="button"
                        className="outline-btn small"
                        onClick={() => onOpenTask(taskNum, 'practice')}
                      >
                        <span>Практика ({task.problems.length} задач)</span>
                      </button>
                      <button
                        type="button"
                        className="ghost-btn small"
                        onClick={() => setExpandedTask(isExpanded ? null : taskNum)}
                      >
                        <CheckSquare size={15} />
                        <span>Чек-лист</span>
                        {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="checklist-grid">
                        {task.problems.map((p) => {
                          const checked = solvedIds.includes(p.id);
                          return (
                            <label key={p.id} className={`checklist-item ${checked ? 'checked' : ''}`}>
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleSolved(p.id)}
                              />
                              <div className="checklist-text">
                                <div className="checklist-source">
                                  {p.isVariant0 && <span className="mini-v0">Variant 0</span>}
                                  {p.tier === 'hard' && <span className="badge badge-hard" style={{ padding: '1px 5px', fontSize: 10 }}>+20%</span>}
                                  <span>{p.source}</span>
                                </div>
                                <div className="checklist-stmt">
                                  <MathText text={p.statement} />
                                </div>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

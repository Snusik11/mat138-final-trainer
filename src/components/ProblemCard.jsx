import React, { useState } from 'react';
import { Lightbulb, ListChecks, Eye, EyeOff, CheckCircle2, Circle, LineChart, ChevronRight, Sigma } from 'lucide-react';
import MathText, { MathBlock } from './MathText';
import MathPlot from './MathPlot';
import { getStepFormula } from '../data/stepFormulas';

export default function ProblemCard({
  problem,
  indexLabel,
  isSolved,
  onToggleSolved,
  hideGraphByDefault = false,
  quizMode = false,
  solutionsLocked = false,
}) {
  const [showHint, setShowHint] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const [showGraph, setShowGraph] = useState(!hideGraphByDefault);

  const totalSteps = problem.steps?.length || 0;
  const allRevealed = totalSteps > 0 && revealedCount >= totalSteps;

  const tierBadge = () => {
    if (problem.isVariant0 || problem.tier === 'v0') {
      return <span className="badge badge-v0">Variant 0</span>;
    }
    if (problem.tier === 'hard') {
      return <span className="badge badge-hard">Hard +20%</span>;
    }
    return <span className="badge badge-core">Core 80%</span>;
  };

  return (
    <article
      className={`problem-card ${isSolved ? 'solved' : ''} ${problem.isVariant0 ? 'variant0' : ''} ${
        problem.tier === 'hard' ? 'hard-tier' : ''
      }`}
    >
      <div className="problem-header">
        <div className="problem-badges">
          {indexLabel && <span className="badge badge-index">{indexLabel}</span>}
          {tierBadge()}
          <span className="badge badge-source">{problem.source}</span>
          <span className="badge badge-var">{problem.variation}</span>
          <span className={`badge badge-diff diff-${problem.difficulty.toLowerCase().replace(/\s+/g, '-')}`}>
            {problem.difficulty}
          </span>
        </div>

        <button
          type="button"
          className={`solve-btn ${isSolved ? 'is-solved' : ''}`}
          onClick={() => onToggleSolved(problem.id)}
          aria-label={isSolved ? 'Отметить как нерешённую' : 'Отметить как решённую'}
        >
          {isSolved ? <CheckCircle2 size={17} /> : <Circle size={17} />}
          <span>{isSolved ? 'Решено' : 'Отметить решённой'}</span>
        </button>
      </div>

      <div className="problem-statement">
        <MathText text={problem.statement} />
      </div>

      {!solutionsLocked && (
        <div className="problem-actions">
          <button
            type="button"
            className={`action-btn ${showHint ? 'active' : ''}`}
            onClick={() => setShowHint((v) => !v)}
          >
            <Lightbulb size={15} />
            <span>{showHint ? 'Скрыть подсказку' : 'Подсказка'}</span>
          </button>

          {!quizMode && totalSteps > 0 && (
            <>
              <button
                type="button"
                className="action-btn"
                onClick={() => setRevealedCount((c) => Math.min(totalSteps, c + 1))}
                disabled={allRevealed}
              >
                <ChevronRight size={15} />
                <span>
                  {revealedCount === 0
                    ? `Шаг 1 / ${totalSteps}`
                    : allRevealed
                    ? 'Все шаги открыты'
                    : `Следующий шаг (${revealedCount + 1}/${totalSteps})`}
                </span>
              </button>

              <button
                type="button"
                className="action-btn secondary"
                onClick={() => setRevealedCount(allRevealed ? 0 : totalSteps)}
              >
                {allRevealed ? <EyeOff size={15} /> : <Eye size={15} />}
                <span>{allRevealed ? 'Скрыть решение' : 'Показать всё решение'}</span>
              </button>
            </>
          )}

          {quizMode && (
            <button
              type="button"
              className="action-btn secondary"
              onClick={() => setRevealedCount(allRevealed ? 0 : totalSteps)}
            >
              {allRevealed ? <EyeOff size={15} /> : <Eye size={15} />}
              <span>{allRevealed ? 'Скрыть разбор' : 'Показать решение'}</span>
            </button>
          )}

          {problem.plot && (
            <button
              type="button"
              className={`action-btn ${showGraph ? 'active' : ''}`}
              onClick={() => setShowGraph((v) => !v)}
            >
              <LineChart size={15} />
              <span>{showGraph ? 'Скрыть график' : 'Показать график'}</span>
            </button>
          )}
        </div>
      )}

      {!solutionsLocked && showHint && (
        <div className="hint-box">
          <div className="hint-title">
            <Lightbulb size={15} /> Подсказка первого шага
          </div>
          <MathText text={problem.hint} />
        </div>
      )}

      {!solutionsLocked && showGraph && problem.plot && (
        <div className="problem-plot-wrap">
          <MathPlot plot={problem.plot} />
        </div>
      )}

      {!solutionsLocked && revealedCount > 0 && (
        <div className="solution-box">
          <div className="solution-header">
            <ListChecks size={16} />
            <span>Пошаговое решение ({revealedCount} / {totalSteps})</span>
          </div>

          <div className="solution-steps">
            {problem.steps.slice(0, revealedCount).map((st, idx) => {
              const formula = getStepFormula(problem.taskNum, st);
              return (
                <div key={idx} className="solution-step">
                  <div className="step-title">
                    <span className="step-num">{idx + 1}</span>
                    <MathText text={st.title} />
                  </div>
                  {formula && (
                    <div className="step-formula-bar">
                      <span className="step-formula-tag">
                        <Sigma size={12} /> Формула · {formula.name}:
                      </span>
                      <span className="step-formula-math">
                        <MathText text={`$${formula.latex}$`} />
                      </span>
                    </div>
                  )}
                  <div className="step-body">
                    <MathText text={st.explanation} />
                    {st.math && <MathBlock latex={st.math} />}
                  </div>
                </div>
              );
            })}
          </div>

          {allRevealed && (
            <div className="final-answer-box">
              <span className="final-answer-label">Final Answer:</span>
              <MathBlock latex={problem.answer} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}

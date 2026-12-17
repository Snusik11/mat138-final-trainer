import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Shuffle, FileCheck2, Trophy, Clock, Flame } from 'lucide-react';
import { TASKS_DATA, VARIANT_0_PROBLEMS } from '../data';
import ProblemCard from './ProblemCard';

function generateMixed8020Variant() {
  // 6 tasks (~80%) from Core/V0 + 2 tasks (~20%) from Hard +20%
  const hardIndices = new Set();
  while (hardIndices.size < 2) {
    hardIndices.add(1 + Math.floor(Math.random() * 8));
  }
  return [1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
    const pool = TASKS_DATA[num].problems;
    const sub = hardIndices.has(num)
      ? pool.filter((p) => p.tier === 'hard')
      : pool.filter((p) => p.tier !== 'hard');
    const source = sub.length > 0 ? sub : pool;
    return source[Math.floor(Math.random() * source.length)];
  });
}

function generateHardcoreVariant() {
  return [1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
    const hardPool = TASKS_DATA[num].problems.filter((p) => p.tier === 'hard');
    const source = hardPool.length > 0 ? hardPool : TASKS_DATA[num].problems;
    return source[Math.floor(Math.random() * source.length)];
  });
}

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function ExamSimulator({ initialMode = 'variant0', solvedIds, onToggleSolved }) {
  const [mode, setMode] = useState(initialMode); // 'variant0' | 'mix8020' | 'hardcore'
  const [questions, setQuestions] = useState(() => {
    if (initialMode === 'mix8020') return generateMixed8020Variant();
    if (initialMode === 'hardcore') return generateHardcoreVariant();
    return VARIANT_0_PROBLEMS;
  });
  const [durationMin, setDurationMin] = useState(120);
  const [secondsLeft, setSecondsLeft] = useState(120 * 60);
  const [running, setRunning] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores] = useState({});
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mat138_final_exam_history') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!running || submitted) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, submitted]);

  const startVariant = (newMode) => {
    setMode(newMode);
    if (newMode === 'mix8020') setQuestions(generateMixed8020Variant());
    else if (newMode === 'hardcore') setQuestions(generateHardcoreVariant());
    else setQuestions(VARIANT_0_PROBLEMS);
    setSubmitted(false);
    setRunning(false);
    setSecondsLeft(durationMin * 60);
    setScores({});
  };

  const handleFinish = () => {
    setRunning(false);
    setSubmitted(true);
    const defaultScores = {};
    questions.forEach((q) => {
      defaultScores[q.taskNum] = TASKS_DATA[q.taskNum].points;
    });
    setScores(defaultScores);
  };

  const totalScore = [1, 2, 3, 4, 5, 6, 7, 8].reduce(
    (sum, n) => sum + Number(scores[n] ?? 0),
    0
  );

  const saveAttempt = () => {
    const modeLabel =
      mode === 'variant0'
        ? 'Examination Card № 0'
        : mode === 'mix8020'
        ? 'Микс 80% / 20%'
        : 'Хардкор 20%';
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleString('ru-RU'),
      mode: modeLabel,
      score: totalScore,
      maxScore: 100,
      timeUsedSec: durationMin * 60 - secondsLeft,
    };
    const next = [entry, ...history].slice(0, 12);
    setHistory(next);
    localStorage.setItem('mat138_final_exam_history', JSON.stringify(next));
  };

  return (
    <div className="page-container">
      <div className="quiz-header-card">
        <div className="quiz-header-top">
          <div>
            <div className="hero-eyebrow">FINAL EXAM SIMULATOR · 100 POINTS</div>
            <h1>Симулятор Final Exam MAT 138</h1>
            <p className="hero-desc">
              Пока идёт таймер, подсказки, графики и разборы скрыты. После нажатия «Завершить и проверить» откроются пошаговые решения с весами 13–13–13–13–13–12–12–11 (итого 100 баллов).
            </p>
          </div>

          <div className="timer-widget">
            <div className={`timer-clock ${secondsLeft < 600 ? 'urgent' : ''}`}>
              <Clock size={20} />
              <span>{formatClock(secondsLeft)}</span>
            </div>
            <div className="timer-btns">
              {!submitted && (
                <button
                  type="button"
                  className="primary-btn small"
                  onClick={() => setRunning((r) => !r)}
                >
                  {running ? <Pause size={14} /> : <Play size={14} />}
                  <span>{running ? 'Пауза' : 'Старт'}</span>
                </button>
              )}
              <button
                type="button"
                className="outline-btn small"
                onClick={() => {
                  setRunning(false);
                  setSubmitted(false);
                  setSecondsLeft(durationMin * 60);
                }}
              >
                <RotateCcw size={14} />
                <span>Сброс</span>
              </button>
            </div>
          </div>
        </div>

        <div className="quiz-toolbar">
          <div className="quiz-mode-btns">
            <button
              type="button"
              className={`filter-pill ${mode === 'variant0' ? 'active' : ''}`}
              onClick={() => startVariant('variant0')}
            >
              Examination Card № 0
            </button>
            <button
              type="button"
              className={`filter-pill ${mode === 'mix8020' ? 'active' : ''}`}
              onClick={() => startVariant('mix8020')}
            >
              <Shuffle size={14} /> Реалистичный микс 80/20
            </button>
            <button
              type="button"
              className={`filter-pill ${mode === 'hardcore' ? 'active' : ''}`}
              onClick={() => startVariant('hardcore')}
            >
              <Flame size={14} /> Хардкор 20%
            </button>
          </div>

          <div className="quiz-duration">
            <label className="select-label">
              Таймер:
              <select
                value={durationMin}
                disabled={running}
                onChange={(e) => {
                  const m = Number(e.target.value);
                  setDurationMin(m);
                  setSecondsLeft(m * 60);
                }}
              >
                <option value={90}>90 мин</option>
                <option value={120}>120 мин (стандарт)</option>
                <option value={150}>150 мин</option>
              </select>
            </label>

            {!submitted && (
              <button type="button" className="primary-btn" onClick={handleFinish}>
                <FileCheck2 size={16} />
                <span>Завершить и проверить</span>
              </button>
            )}
          </div>
        </div>

        {submitted && (
          <div className="quiz-score-banner">
            <div className="score-summary">
              <Trophy size={22} className="text-amber" />
              <span>
                Самооценка: <strong>{totalScore} / 100 баллов</strong>
              </span>
              <button type="button" className="primary-btn small" onClick={saveAttempt}>
                Сохранить попытку
              </button>
            </div>

            <div className="score-inputs-row">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
                const maxPts = TASKS_DATA[num].points;
                return (
                  <label key={num} className="score-chip">
                    <span>Task {num} (/{maxPts})</span>
                    <input
                      type="number"
                      min="0"
                      max={maxPts}
                      step="1"
                      value={scores[num] ?? maxPts}
                      onChange={(e) =>
                        setScores((prev) => ({
                          ...prev,
                          [num]: Math.min(maxPts, Math.max(0, Number(e.target.value))),
                        }))
                      }
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="problems-list">
        {questions.map((q) => (
          <ProblemCard
            key={q.id}
            problem={q}
            indexLabel={`Task ${q.taskNum} (${TASKS_DATA[q.taskNum].points} pts)`}
            isSolved={solvedIds.includes(q.id)}
            onToggleSolved={onToggleSolved}
            quizMode={!submitted}
            solutionsLocked={!submitted}
          />
        ))}
      </div>

      {history.length > 0 && (
        <section className="theory-card quiz-history">
          <h2>История попыток Final</h2>
          <div className="history-list">
            {history.map((h) => (
              <div key={h.id} className="history-row">
                <span className="badge badge-source">{h.mode}</span>
                <span>{h.date}</span>
                <span>Время: {formatClock(h.timeUsedSec)}</span>
                <strong>
                  {h.score} / {h.maxScore} pts
                </strong>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

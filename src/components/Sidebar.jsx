import React from 'react';
import {
  Map, Timer, Sun, Moon, BookOpen, CheckCircle2, Circle, Clock,
  GitBranch, FileSpreadsheet, Dumbbell, BookMarked,
} from 'lucide-react';
import { TASKS_DATA } from '../data';

export default function Sidebar({
  activeView,
  onSelectView,
  solvedIds,
  taskStatuses,
  theme,
  onToggleTheme,
  mobileOpen,
  onCloseMobile,
}) {
  const totalProblems = Object.values(TASKS_DATA).reduce((acc, t) => acc + t.problems.length, 0);
  const solvedCount = solvedIds.length;
  const pct = totalProblems > 0 ? Math.round((solvedCount / totalProblems) * 100) : 0;

  const statusDot = (status) => {
    if (status === 'mastered') return <CheckCircle2 size={14} className="text-emerald" />;
    if (status === 'in_progress') return <Clock size={14} className="text-amber" />;
    return <Circle size={14} className="text-muted" />;
  };

  const navClick = (v) => {
    onSelectView(v);
    onCloseMobile();
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-badge">∑</div>
          <div>
            <div className="brand-title">MAT 138</div>
            <div className="brand-sub">Final Exam Trainer (100 pts)</div>
          </div>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <div className="sidebar-progress">
        <div className="sidebar-progress-top">
          <span>Общий прогресс</span>
          <strong>
            {solvedCount} / {totalProblems} ({pct}%)
          </strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <nav className="sidebar-nav">
        <button
          type="button"
          className={`nav-item ${activeView === 'roadmap' ? 'active' : ''}`}
          onClick={() => navClick('roadmap')}
        >
          <Map size={18} />
          <span>Roadmap подготовки</span>
        </button>

        <button
          type="button"
          className={`nav-item ${activeView === 'exam' ? 'active' : ''}`}
          onClick={() => navClick('exam')}
        >
          <Timer size={18} />
          <span>Симулятор Final (100 pts)</span>
        </button>

        <button
          type="button"
          className={`nav-item ${activeView === 'trees' ? 'active' : ''}`}
          onClick={() => navClick('trees')}
        >
          <GitBranch size={18} />
          <span>Деревья решений (5)</span>
        </button>

        <button
          type="button"
          className={`nav-item ${activeView === 'cheatsheets' ? 'active' : ''}`}
          onClick={() => navClick('cheatsheets')}
        >
          <FileSpreadsheet size={18} />
          <span>Читшиты и формулы</span>
        </button>

        <button
          type="button"
          className={`nav-item nav-gaps ${activeView === 'trainers' ? 'active' : ''}`}
          onClick={() => navClick('trainers')}
        >
          <Dumbbell size={18} />
          <span>Тренажёры: 85 карточек</span>
        </button>

        <button
          type="button"
          className={`nav-item ${activeView === 'siblings' ? 'active' : ''}`}
          onClick={() => navClick('siblings')}
        >
          <BookMarked size={18} />
          <span>Смежные темы (из лекций)</span>
        </button>

        <div className="nav-section-label">8 задач файнала (100 баллов)</div>

        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
          const t = TASKS_DATA[num];
          const taskSolved = t.problems.filter((p) => solvedIds.includes(p.id)).length;
          const st = taskStatuses[num] || 'not_started';
          return (
            <button
              key={num}
              type="button"
              className={`nav-task ${activeView === `task-${num}` ? 'active' : ''}`}
              onClick={() => navClick(`task-${num}`)}
            >
              <span className="nav-task-num" style={{ background: t.accent }}>
                {num}
              </span>
              <div className="nav-task-info">
                <div className="nav-task-title">{t.titleEn}</div>
                <div className="nav-task-meta">
                  <span>{t.points} pts</span>
                  <span>·</span>
                  <span>
                    {taskSolved}/{t.problems.length}
                  </span>
                </div>
              </div>
              {statusDot(st)}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <BookOpen size={14} />
        <span>Lectures 4–12 · Ryabushko · Thomas</span>
      </div>
    </aside>
  );
}

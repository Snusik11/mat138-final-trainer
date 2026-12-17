import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import RoadmapView from './components/RoadmapView';
import TaskView from './components/TaskView';
import DecisionTreesView from './components/DecisionTreesView';
import CheatsheetsView from './components/CheatsheetsView';
import TrainersView from './components/TrainersView';
import SiblingsView from './components/SiblingsView';
import ExamSimulator from './components/ExamSimulator';

export default function App() {
  const [activeView, setActiveView] = useState('roadmap');
  const [taskInitialTab, setTaskInitialTab] = useState('theory');
  const [examInitialMode, setExamInitialMode] = useState('variant0');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [theme, setTheme] = useState(() => localStorage.getItem('mat138_final_theme') || 'dark');
  const [solvedIds, setSolvedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mat138_final_solved_ids') || '[]');
    } catch {
      return [];
    }
  });
  const [taskStatuses, setTaskStatuses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mat138_final_task_statuses') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('mat138_final_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('mat138_final_solved_ids', JSON.stringify(solvedIds));
  }, [solvedIds]);

  useEffect(() => {
    localStorage.setItem('mat138_final_task_statuses', JSON.stringify(taskStatuses));
  }, [taskStatuses]);

  const handleToggleSolved = (id) => {
    setSolvedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleChangeStatus = (taskNum, status) => {
    setTaskStatuses((prev) => ({ ...prev, [taskNum]: status }));
  };

  const handleOpenTask = (num, tab = 'theory') => {
    setTaskInitialTab(tab);
    setActiveView(`task-${num}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartExam = (mode = 'variant0') => {
    setExamInitialMode(mode);
    setActiveView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    if (window.confirm('Сбросить весь прогресс по задачам и статусам Final?')) {
      setSolvedIds([]);
      setTaskStatuses({});
    }
  };

  const activeTaskNum = activeView.startsWith('task-') ? Number(activeView.slice(5)) : null;

  return (
    <div className="app-shell">
      <button
        type="button"
        className="mobile-menu-btn"
        onClick={() => setMobileOpen((o) => !o)}
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        <span>Меню</span>
      </button>

      <Sidebar
        activeView={activeView}
        onSelectView={(v) => {
          setTaskInitialTab('theory');
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        solvedIds={solvedIds}
        taskStatuses={taskStatuses}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <main className="main-content">
        {activeView === 'roadmap' && (
          <RoadmapView
            solvedIds={solvedIds}
            onToggleSolved={handleToggleSolved}
            taskStatuses={taskStatuses}
            onChangeStatus={handleChangeStatus}
            onOpenTask={handleOpenTask}
            onStartExam={handleStartExam}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeTaskNum && (
          <TaskView
            key={`${activeTaskNum}-${taskInitialTab}`}
            taskNum={activeTaskNum}
            initialTab={taskInitialTab}
            solvedIds={solvedIds}
            onToggleSolved={handleToggleSolved}
            taskStatuses={taskStatuses}
            onChangeStatus={handleChangeStatus}
            onOpenTrees={() => {
              setActiveView('trees');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'trees' && <DecisionTreesView onOpenTask={handleOpenTask} />}
        {activeView === 'cheatsheets' && <CheatsheetsView />}
        {activeView === 'trainers' && <TrainersView />}
        {activeView === 'siblings' && <SiblingsView />}

        {activeView === 'exam' && (
          <ExamSimulator
            key={examInitialMode}
            initialMode={examInitialMode}
            solvedIds={solvedIds}
            onToggleSolved={handleToggleSolved}
          />
        )}
      </main>
    </div>
  );
}

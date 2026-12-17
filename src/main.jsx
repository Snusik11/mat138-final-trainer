import React from 'react';
import ReactDOM from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './index.css';
import App from './App';

const PROGRESS_KEYS = [
  'mat138_final_theme',
  'mat138_final_solved_ids',
  'mat138_final_task_statuses',
  'mat138_final_exam_history',
  'mat138_final_drill_wrong',
];

const DEFAULT_SEED = {
  mat138_final_theme: 'dark',
  mat138_final_solved_ids: JSON.stringify([
    't6-v0', 't6-c1', 't6-c2', 't6-h1', 't7-v0', 't7-c1', 't7-c6', 't7-h1',
    't5-v0', 't5-c1', 't5-h1', 't5-h3', 't5-h5', 't4-v0', 't4-c1', 't4-c2',
    't4-c3', 't4-c4', 't4-c5', 't4-h1', 't4-h2', 't3-v0', 't3-c1', 't3-c2',
    't3-c3', 't2-c1', 't2-c3', 't2-c4', 't2-v0', 't2-c5', 't2-h1', 't2-h2',
    't1-v0', 't1-c1', 't1-c2', 't1-c3', 't1-c4', 't1-c5', 't1-h1', 't8-v0',
    't8-c1', 't8-c2', 't1-c6', 't2-sr2', 't7-c4', 't8-c4',
  ]),
  mat138_final_task_statuses: JSON.stringify({
    1: 'in_progress',
    4: 'in_progress',
    5: 'in_progress',
    6: 'in_progress',
    7: 'in_progress',
    8: 'mastered',
  }),
};

if (localStorage.getItem('mat138_final_solved_ids') === null && localStorage.getItem('mat138_final_task_statuses') === null) {
  Object.entries(DEFAULT_SEED).forEach(([k, v]) => {
    if (localStorage.getItem(k) === null) localStorage.setItem(k, v);
  });
}

if (window.location.hash.startsWith('#import=')) {
  try {
    const raw = window.location.hash.slice('#import='.length);
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (data && typeof data === 'object') {
      PROGRESS_KEYS.forEach((k) => {
        if (typeof data[k] === 'string') localStorage.setItem(k, data[k]);
      });
    }
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  } catch {
    // ignore invalid import payload
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

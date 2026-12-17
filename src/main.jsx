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

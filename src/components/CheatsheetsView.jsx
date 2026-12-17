import React, { useState, useMemo } from 'react';
import { FileSpreadsheet, Minimize2, Maximize2 } from 'lucide-react';
import { CHEATSHEETS } from '../data/cheatsheets';
import MathText from './MathText';

export default function CheatsheetsView() {
  const [tabId, setTabId] = useState(CHEATSHEETS[0].id);
  const [query, setQuery] = useState('');
  const [compact, setCompact] = useState(false);

  const activeSheet = CHEATSHEETS.find((s) => s.id === tabId) || CHEATSHEETS[0];

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeSheet.cards;
    return activeSheet.cards
      .map((card) => {
        const rows = card.rows.filter(
          (r) =>
            r.left.toLowerCase().includes(q) ||
            r.right.toLowerCase().includes(q) ||
            r.note.toLowerCase().includes(q) ||
            card.title.toLowerCase().includes(q)
        );
        return { ...card, rows };
      })
      .filter((card) => card.rows.length > 0);
  }, [activeSheet, query]);

  return (
    <div className={`page-container ${compact ? 'cheat-compact' : ''}`}>
      <div className="task-banner" style={{ borderLeftColor: '#10b981' }}>
        <div className="task-banner-top">
          <div>
            <div className="task-banner-eyebrow">CHEATSHEETS · ШПАРГАЛКИ И ТАБЛИЦЫ ФОРМУЛ</div>
            <h1>Читшиты курса MAT 138</h1>
            <p className="task-banner-ru">
              <MathText text="Собрано строго по лекциям Мадины Каламан (Lectures 4, 6–12) и Series_cheatsheet.pdf: таблица Лапласа, тесты рядов, полярный якобиан, векторы, Эйлер–Фурье ($a_0/2$) и DI-таблицы." />
            </p>
          </div>
          <button
            type="button"
            className="outline-btn small"
            onClick={() => setCompact((c) => !c)}
          >
            {compact ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
            <span>{compact ? 'Обычный вид' : 'Компактный вид'}</span>
          </button>
        </div>

        <div className="tab-bar gp-tabs">
          {CHEATSHEETS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`tab-btn ${tabId === s.id ? 'active' : ''}`}
              onClick={() => setTabId(s.id)}
            >
              <FileSpreadsheet size={15} />
              <span>{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="cheat-toolbar">
        <input
          type="search"
          className="cheat-search"
          placeholder="Поиск формулы (sinh, Heaviside, Leibniz)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="gp-small">
          Карточек: {filteredCards.length}
        </span>
      </div>

      {filteredCards.length === 0 ? (
        <div className="empty-state">Ничего не найдено по запросу «{query}».</div>
      ) : (
        <div className="cheat-grid">
          {filteredCards.map((card, i) => (
            <section key={i} className="cheat-card">
              <h3><MathText text={card.title} /></h3>
              <div className="cheat-table-wrap">
                <table className="cheat-table">
                  <thead>
                    <tr>
                      <th>Что / Условие</th>
                      <th>Формула</th>
                      <th>Подсказка</th>
                    </tr>
                  </thead>
                  <tbody>
                    {card.rows.map((r, ri) => (
                      <tr key={ri}>
                        <td><MathText text={r.left} /></td>
                        <td><MathText text={r.right} /></td>
                        <td className="gp-small"><MathText text={r.note} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

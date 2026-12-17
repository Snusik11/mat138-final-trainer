import React, { useState, useMemo, useCallback } from 'react';
import {
  Dumbbell, Layers, Sigma, AlertTriangle, RotateCcw, ArrowRight, Check, X, HelpCircle, Eye,
} from 'lucide-react';
import MathText, { MathBlock } from './MathText';
import {
  CLASSIFY_CATEGORIES,
  CLASSIFY_DRILL,
  FORMULA_DRILL,
  TRAP_DRILL,
} from '../data/trainers';

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function loadWrong() {
  try {
    const v = JSON.parse(localStorage.getItem('mat138_final_drill_wrong') || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function saveWrong(list) {
  try {
    localStorage.setItem('mat138_final_drill_wrong', JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

/* ─────────────── 1. Классификация типа задачи / метода ─────────────── */
function ClassifyTab({ wrongIds, updateWrong }) {
  const [catFilter, setCatFilter] = useState('all');
  const [deck, setDeck] = useState(() => shuffle(CLASSIFY_DRILL.map((d) => d.id)));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);
  const [stats, setStats] = useState({ done: 0, right: 0 });

  const byId = useMemo(() => Object.fromEntries(CLASSIFY_DRILL.map((d) => [d.id, d])), []);
  const cur = deck[pos] ? byId[deck[pos]] : null;

  const wrongInClassify = useMemo(
    () => CLASSIFY_DRILL.filter((d) => wrongIds.includes(d.id)).length,
    [wrongIds]
  );

  const startDeck = useCallback((nextCat, onlyWrong = false) => {
    let ids = CLASSIFY_DRILL.filter((d) => nextCat === 'all' || d.cat === nextCat).map((d) => d.id);
    if (onlyWrong) ids = ids.filter((id) => loadWrong().includes(id));
    setCatFilter(nextCat);
    setDeck(shuffle(ids));
    setPos(0);
    setPicked(null);
    setStats({ done: 0, right: 0 });
  }, []);

  const choose = (optIdx) => {
    if (picked !== null || !cur) return;
    const ok = optIdx === cur.correctIdx;
    setPicked(optIdx);
    setStats((s) => ({ done: s.done + 1, right: s.right + (ok ? 1 : 0) }));
    updateWrong(cur.id, ok);
  };

  const next = () => {
    setPicked(null);
    setPos((p) => p + 1);
  };

  const finished = !cur;
  const ok = picked !== null && cur && picked === cur.correctIdx;

  return (
    <div className="gp-stack">
      <div className="theory-card gp-intro">
        <h2><Layers size={19} /> Классификация задач и выбор метода (30 карточек)</h2>
        <p>
          Увидеть тип задачи за 5 секунд до того, как начнёшь считать: форма $y_p$, разложение Лапласа, тест на концах ряда, полярный или $dx\\,dy$ порядок, симметрия Фурье.
        </p>
        <div className="filter-group gp-pills">
          <button
            type="button"
            className={`filter-pill ${catFilter === 'all' ? 'active' : ''}`}
            onClick={() => startDeck('all')}
          >
            Все ({CLASSIFY_DRILL.length})
          </button>
          {CLASSIFY_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`filter-pill ${catFilter === c.id ? 'active' : ''}`}
              onClick={() => startDeck(c.id)}
            >
              {c.name}
            </button>
          ))}
          <button
            type="button"
            className="filter-pill"
            disabled={wrongInClassify === 0}
            onClick={() => startDeck('all', true)}
          >
            Мои ошибки ({wrongInClassify})
          </button>
        </div>
        <div className="gp-score">
          Прогресс: <strong>{pos + (picked !== null ? 1 : 0)}</strong> / {deck.length} · верно: <strong>{stats.right}</strong> / {stats.done}
        </div>
      </div>

      {finished ? (
        <div className="theory-card gp-finish">
          <h2><Check size={19} /> Колода пройдена!</h2>
          <p>Результат: <strong>{stats.right}</strong> из <strong>{stats.done}</strong>.</p>
          <div className="gp-actions">
            <button type="button" className="primary-btn" onClick={() => startDeck(catFilter)}>
              <RotateCcw size={15} /> Заново
            </button>
            {wrongInClassify > 0 && (
              <button type="button" className="ghost-btn" onClick={() => startDeck('all', true)}>
                Повторить ошибки ({wrongInClassify})
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="theory-card">
          <div className="gp-label">{CLASSIFY_CATEGORIES.find((c) => c.id === cur.cat)?.name}</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 6 }}>
            <MathText text={cur.prompt} />
          </div>

          <div className="mc-options-grid">
            {cur.options.map((opt, idx) => {
              const isCorrect = picked !== null && idx === cur.correctIdx;
              const isWrong = picked === idx && idx !== cur.correctIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={picked !== null}
                  className={`mc-option-btn ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => choose(idx)}
                >
                  <MathText text={opt} />
                </button>
              );
            })}
            <button
              type="button"
              disabled={picked !== null}
              className={`mc-option-btn ${picked === -1 ? 'wrong' : ''}`}
              onClick={() => choose(-1)}
            >
              <HelpCircle size={14} style={{ marginRight: 6 }} /> Не уверен / Показать ответ
            </button>
          </div>

          {picked !== null && (
            <div className="gp-reveal">
              <div className={`gp-feedback ${ok ? 'ok' : 'bad'}`}>
                {ok ? <Check size={16} /> : <X size={16} />}
                <span>{ok ? 'Верно!' : 'Не совсем так.'}</span>
              </div>
              <div className="gp-why">
                <span className="gp-label">Разбор</span>
                <MathText text={cur.why} />
              </div>
              <div className="gp-actions">
                <button type="button" className="primary-btn" onClick={next}>
                  Дальше <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────────── 2. Тренажёр формул (MC + Flashcards) ─────────────── */
function FormulaTab({ wrongIds, updateWrong }) {
  const [mode, setMode] = useState('mc'); // 'mc' | 'flash'
  const [catFilter, setCatFilter] = useState('all');
  const [deck, setDeck] = useState(() => shuffle(FORMULA_DRILL.map((d) => d.id)));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const [stats, setStats] = useState({ done: 0, right: 0 });

  const categories = useMemo(() => ['all', ...Array.from(new Set(FORMULA_DRILL.map((d) => d.cat)))], []);
  const byId = useMemo(() => Object.fromEntries(FORMULA_DRILL.map((d) => [d.id, d])), []);
  const cur = deck[pos] ? byId[deck[pos]] : null;

  const wrongCount = useMemo(
    () => FORMULA_DRILL.filter((d) => wrongIds.includes(d.id)).length,
    [wrongIds]
  );

  const startDeck = useCallback((nextCat, onlyWrong = false) => {
    let ids = FORMULA_DRILL.filter((d) => nextCat === 'all' || d.cat === nextCat).map((d) => d.id);
    if (onlyWrong) ids = ids.filter((id) => loadWrong().includes(id));
    setCatFilter(nextCat);
    setDeck(shuffle(ids));
    setPos(0);
    setPicked(null);
    setFlipped(false);
    setStats({ done: 0, right: 0 });
  }, []);

  const choose = (idx) => {
    if (picked !== null || !cur) return;
    const ok = idx === 0;
    setPicked(idx);
    setStats((s) => ({ done: s.done + 1, right: s.right + (ok ? 1 : 0) }));
    updateWrong(cur.id, ok);
  };

  // Shuffled option order per card
  const shuffledOpts = useMemo(() => {
    if (!cur) return [];
    const pairs = cur.options.map((text, origIdx) => ({ text, origIdx }));
    return shuffle(pairs);
  }, [cur]);

  const gradeFlash = (ok) => {
    if (!cur) return;
    setStats((s) => ({ done: s.done + 1, right: s.right + (ok ? 1 : 0) }));
    updateWrong(cur.id, ok);
    setFlipped(false);
    setPos((p) => p + 1);
  };

  const nextMc = () => {
    setPicked(null);
    setPos((p) => p + 1);
  };

  const finished = !cur;

  return (
    <div className="gp-stack">
      <div className="theory-card gp-intro">
        <div className="roadmap-top-row">
          <div>
            <h2><Sigma size={19} /> Тренажёр формул ({FORMULA_DRILL.length} карточек)</h2>
            <p>
              Таблицы Лапласа, Фурье (с $a_0/2$), полярные кривые, векторы и ряды. Тренируй в режиме теста или переворота флэш-карточек!
            </p>
          </div>
          <div className="filter-group">
            <button
              type="button"
              className={`filter-pill ${mode === 'mc' ? 'active' : ''}`}
              onClick={() => { setMode('mc'); setPicked(null); }}
            >
              Тест (4 варианта)
            </button>
            <button
              type="button"
              className={`filter-pill ${mode === 'flash' ? 'active' : ''}`}
              onClick={() => { setMode('flash'); setFlipped(false); }}
            >
              Флэш-карточки
            </button>
          </div>
        </div>

        <div className="filter-group gp-pills">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter-pill ${catFilter === c ? 'active' : ''}`}
              onClick={() => startDeck(c)}
            >
              {c === 'all' ? `Все (${FORMULA_DRILL.length})` : c}
            </button>
          ))}
          <button
            type="button"
            className="filter-pill"
            disabled={wrongCount === 0}
            onClick={() => startDeck('all', true)}
          >
            Мои ошибки ({wrongCount})
          </button>
        </div>

        <div className="gp-score">
          Прогресс: <strong>{pos}</strong> / {deck.length} · верно: <strong>{stats.right}</strong> / {stats.done}
        </div>
      </div>

      {finished ? (
        <div className="theory-card gp-finish">
          <h2><Check size={19} /> Все формулы пройдены!</h2>
          <p>Точность: <strong>{stats.right}</strong> / <strong>{stats.done}</strong>.</p>
          <div className="gp-actions">
            <button type="button" className="primary-btn" onClick={() => startDeck(catFilter)}>
              <RotateCcw size={15} /> Ещё круг
            </button>
          </div>
        </div>
      ) : mode === 'mc' ? (
        <div className="theory-card">
          <div className="gp-label">{cur.cat}</div>
          <div style={{ fontSize: 16.5, fontWeight: 600, marginTop: 6 }}>
            <MathText text={cur.prompt} />
          </div>

          <div className="mc-options-grid">
            {shuffledOpts.map(({ text, origIdx }, idx) => {
              const isCorrect = picked !== null && origIdx === 0;
              const isWrong = picked === origIdx && origIdx !== 0;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={picked !== null}
                  className={`mc-option-btn ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => choose(origIdx)}
                >
                  <MathText text={text} />
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="gp-reveal">
              <div className={`gp-feedback ${picked === 0 ? 'ok' : 'bad'}`}>
                {picked === 0 ? <Check size={16} /> : <X size={16} />}
                <span>{picked === 0 ? 'Точно!' : 'Ошибка — посмотри формулу ниже.'}</span>
              </div>
              <div className="gp-why">
                <MathText text={cur.why} />
              </div>
              <div className="gp-actions">
                <button type="button" className="primary-btn" onClick={nextMc}>
                  Дальше <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="theory-card">
          <div className="gp-label">{cur.cat}</div>
          <div
            className="flashcard-box"
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}
          >
            <div style={{ fontSize: 17, fontWeight: 700 }}>
              <MathText text={cur.prompt} />
            </div>
            {!flipped ? (
              <div className="gp-small" style={{ marginTop: 12 }}>
                <Eye size={14} style={{ verticalAlign: 'middle' }} /> Нажми, чтобы перевернуть карточку
              </div>
            ) : (
              <div className="flashcard-answer">
                <MathBlock latex={cur.answerLatex} />
                <div className="gp-small" style={{ marginTop: 8 }}>
                  <MathText text={cur.why} />
                </div>
              </div>
            )}
          </div>
          {flipped && (
            <div className="gp-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="outline-btn" onClick={() => gradeFlash(false)}>
                <X size={15} style={{ color: 'var(--rose)' }} /> Забыл (повторить)
              </button>
              <button type="button" className="primary-btn" onClick={() => gradeFlash(true)}>
                <Check size={15} /> Помню уверенно
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────────── 3. Детектор ловушек +20% ─────────────── */
function TrapTab() {
  const [deck, setDeck] = useState(() => shuffle(TRAP_DRILL.map((d) => d.id)));
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const byId = useMemo(() => Object.fromEntries(TRAP_DRILL.map((d) => [d.id, d])), []);
  const cur = deck[pos] ? byId[deck[pos]] : null;

  const restart = () => {
    setDeck(shuffle(TRAP_DRILL.map((d) => d.id)));
    setPos(0);
    setRevealed(false);
  };

  return (
    <div className="gp-stack">
      <div className="theory-card gp-intro">
        <h2><AlertTriangle size={19} /> Детектор ловушек и усложнений 20% ({TRAP_DRILL.length} кейсов)</h2>
        <p>
          В каждой карточке описано «почти правильное» решение студента. Найди ошибку в голове за 10 секунд, затем открой вердикт!
        </p>
        <div className="gp-score">
          Карточка: <strong>{Math.min(pos + 1, deck.length)}</strong> / {deck.length}
        </div>
      </div>

      {!cur ? (
        <div className="theory-card">
          <h2>Все {TRAP_DRILL.length} ловушек пройдены!</h2>
          <button type="button" className="primary-btn" onClick={restart}>
            <RotateCcw size={15} /> Перемешать и заново
          </button>
        </div>
      ) : (
        <div className="theory-card">
          <div className="badge badge-hard" style={{ display: 'inline-block', marginBottom: 10 }}>
            {cur.task}
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 14 }}>
            <MathText text={cur.statement} />
          </div>

          {!revealed ? (
            <button type="button" className="primary-btn" onClick={() => setRevealed(true)}>
              <Eye size={15} /> Показать ловушку и исправление
            </button>
          ) : (
            <div className="gp-reveal">
              <div className="trap-item">
                <h3>Где ошибка?</h3>
                <p><MathText text={cur.trap} /></p>
              </div>
              <div className="final-answer-box">
                <span className="final-answer-label">Как правильно: </span>
                <MathText text={cur.fix} />
              </div>
              <div className="gp-actions">
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => {
                    setRevealed(false);
                    setPos((p) => p + 1);
                  }}
                >
                  Следующая ловушка <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TrainersView() {
  const [tab, setTab] = useState('classify');
  const [wrongIds, setWrongIds] = useState(loadWrong);

  const updateWrong = useCallback((id, ok) => {
    setWrongIds((prev) => {
      const next = ok ? prev.filter((x) => x !== id) : prev.includes(id) ? prev : [...prev, id];
      saveWrong(next);
      return next;
    });
  }, []);

  return (
    <div className="page-container">
      <div className="task-banner" style={{ borderLeftColor: '#f43f5e' }}>
        <div className="task-banner-top">
          <div>
            <div className="task-banner-eyebrow">INTERACTIVE DRILLS · 85 ТРЕНИРОВОЧНЫХ КАРТОЧЕК</div>
            <h1>Тренажёры формул, классификации и ловушек</h1>
            <p className="task-banner-ru">
              Отработка быстрого распознавания методов, точных формул без подглядывания и 20%-х экзаменационных подвохов.
            </p>
          </div>
        </div>
        <div className="tab-bar gp-tabs">
          <button
            type="button"
            className={`tab-btn ${tab === 'classify' ? 'active' : ''}`}
            onClick={() => setTab('classify')}
          >
            <Layers size={16} />
            <span>Классификация (30)</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'formula' ? 'active' : ''}`}
            onClick={() => setTab('formula')}
          >
            <Sigma size={16} />
            <span>Тренажёр формул (35)</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'trap' ? 'active' : ''}`}
            onClick={() => setTab('trap')}
          >
            <AlertTriangle size={16} />
            <span>Детектор ловушек +20% (20)</span>
          </button>
        </div>
      </div>

      {tab === 'classify' && <ClassifyTab wrongIds={wrongIds} updateWrong={updateWrong} />}
      {tab === 'formula' && <FormulaTab wrongIds={wrongIds} updateWrong={updateWrong} />}
      {tab === 'trap' && <TrapTab />}
    </div>
  );
}

import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import katex from 'katex';

/**
 * Renders mixed text with inline ($...$) and display ($$...$$) LaTeX via KaTeX.
 */
export default function MathText({ text, className = '' }) {
  const html = useMemo(() => {
    if (!text) return '';
    const str = String(text);
    // Split on $$...$$ or $...$
    const tokens = [];
    let i = 0;
    while (i < str.length) {
      if (str[i] === '$' && str[i + 1] === '$') {
        const end = str.indexOf('$$', i + 2);
        if (end !== -1) {
          tokens.push({ type: 'display', content: str.slice(i + 2, end) });
          i = end + 2;
          continue;
        }
      }
      if (str[i] === '$') {
        const end = str.indexOf('$', i + 1);
        if (end !== -1) {
          tokens.push({ type: 'inline', content: str.slice(i + 1, end) });
          i = end + 1;
          continue;
        }
      }
      const nextDollar = str.indexOf('$', i + 1);
      if (nextDollar === -1) {
        tokens.push({ type: 'text', content: str.slice(i) });
        break;
      } else {
        tokens.push({ type: 'text', content: str.slice(i, nextDollar) });
        i = nextDollar;
      }
    }

    return tokens
      .map((tok) => {
        if (tok.type === 'text') {
          return tok.content
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\n/g, '<br/>');
        }
        try {
          return katex.renderToString(tok.content.trim(), {
            displayMode: tok.type === 'display',
            throwOnError: false,
            strict: false,
          });
        } catch {
          return tok.content;
        }
      })
      .join('');
  }, [text]);

  return <span className={`math-text ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

// Режем длинную формулу на строки по верхнеуровневым \quad / \qquad,
// чтобы она переносилась вертикально, а не уезжала в горизонтальную прокрутку.
function splitTopLevel(latex) {
  const parts = [];
  let depth = 0;
  let env = 0;
  let buf = '';
  let i = 0;
  while (i < latex.length) {
    const ch = latex[i];
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    if (ch === '\\') {
      const m = latex.slice(i).match(/^\\[a-zA-Z]+/);
      if (m) {
        const cmd = m[0];
        if (cmd === '\\begin' || cmd === '\\left') env++;
        else if (cmd === '\\end' || cmd === '\\right') env--;
        else if ((cmd === '\\quad' || cmd === '\\qquad') && depth === 0 && env === 0) {
          parts.push(buf);
          buf = '';
          i += cmd.length;
          continue;
        }
        buf += cmd;
        i += cmd.length;
        continue;
      }
      buf += latex.slice(i, i + 2);
      i += 2;
      continue;
    }
    buf += ch;
    i++;
  }
  parts.push(buf);

  const clean = parts.map((x) => x.trim().replace(/[,;]\s*$/, '').trim()).filter(Boolean);
  const lines = [];
  let prefix = '';
  for (const part of clean) {
    if (/^\\text\{\s*(or|and|или|и)\s*\}$/.test(part)) {
      prefix = part + '\\; ';
      continue;
    }
    // пояснение в скобках «(center …)» приклеиваем к предыдущей строке
    if (lines.length && /^\(/.test(part) && !prefix) {
      lines[lines.length - 1] += '\\quad ' + part;
      continue;
    }
    lines.push(prefix + part);
    prefix = '';
  }
  return lines;
}

// KaTeX заменяет пробелы внутри \\text{...} неразрывными, и длинный текст не переносится.
// Для режима переноса разбиваем \\text{a b c} на отдельные слова, между которыми можно ломать строку.
function breakableText(latex) {
  return latex.replace(/\\text\{([^{}]*)\}/g, (_, body) =>
    body
      .split(/(\s+)/)
      .filter((w) => w !== '')
      .map((w) => (/^\s+$/.test(w) ? '\\ ' : `\\text{${w}}`))
      .join('')
  );
}

function renderKatex(latex) {
  try {
    return katex.renderToString(latex, { displayMode: true, throwOnError: false, strict: false });
  } catch {
    return latex;
  }
}

export function MathBlock({ latex, className = '' }) {
  const ref = useRef(null);
  const natural = useRef(-1); // ширина формулы в одну строку
  const lineMax = useRef(-1); // ширина самой широкой строки при разбиении
  const [mode, setMode] = useState('full'); // full | split | wrap | split-wrap

  const { full, lines, fullWrap, linesWrap } = useMemo(() => {
    if (!latex) return { full: '', lines: null, fullWrap: '', linesWrap: null };
    const src = String(latex).trim();
    const parts = splitTopLevel(src);
    const multi = parts.length > 1;
    return {
      full: renderKatex(src),
      lines: multi ? parts.map(renderKatex) : null,
      fullWrap: renderKatex(breakableText(src)),
      linesWrap: multi ? parts.map((x) => renderKatex(breakableText(x))) : null,
    };
  }, [latex]);

  // Горизонтальной прокрутки быть не должно:
  // сначала формула целиком, не влезла — режем по \quad на строки,
  // всё ещё не влезла — разрешаем KaTeX переносить внутри строки.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    natural.current = -1;
    lineMax.current = -1;
    setMode('full');
    return undefined;
  }, [latex]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const widest = () => Math.max(0, ...[...el.querySelectorAll('.katex-html')].map((k) => k.scrollWidth));
    const check = () => {
      const avail = el.clientWidth;
      if (avail <= 0) return;
      if (mode === 'full') natural.current = widest();
      else if (mode === 'split') lineMax.current = widest();
      let next;
      if (natural.current >= 0 && natural.current <= avail + 1) next = 'full';
      else if (lines) {
        if (lineMax.current < 0 || lineMax.current <= avail + 1) next = 'split';
        else next = 'split-wrap';
      } else next = 'wrap';
      if (next !== mode) setMode(next);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode, lines, full]);

  const wrapping = mode === 'wrap' || mode === 'split-wrap';
  const useLines = lines && (mode === 'split' || mode === 'split-wrap');
  const srcLines = wrapping ? linesWrap : lines;
  const html = useLines ? srcLines.map((h) => `<div class="math-line">${h}</div>`).join('') : wrapping ? fullWrap : full;
  const wrap = wrapping ? 'math-wrap' : '';
  return <div ref={ref} className={`math-block ${wrap} ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

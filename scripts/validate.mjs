import katex from 'katex';
import { TASKS_DATA, ALL_PROBLEMS, VARIANT_0_PROBLEMS } from '../src/data/index.js';
import { DECISION_TREES } from '../src/data/trees.js';
import { CHEATSHEETS } from '../src/data/cheatsheets.js';
import { CLASSIFY_DRILL, FORMULA_DRILL, TRAP_DRILL } from '../src/data/trainers.js';
import { SIBLING_TOPICS } from '../src/data/siblings.js';

let katexCount = 0;
const katexErrors = [];
const plotErrors = [];
const structureErrors = [];

function checkLatex(expr, context) {
  if (!expr) return;
  katexCount++;
  try {
    katex.renderToString(String(expr).trim(), { displayMode: true, throwOnError: true, strict: false });
  } catch (err) {
    katexErrors.push({ context, expr, error: err.message });
  }
}

function checkMixedText(text, context) {
  if (!text) return;
  const str = String(text);
  let i = 0;
  while (i < str.length) {
    if (str[i] === '$' && str[i + 1] === '$') {
      const end = str.indexOf('$$', i + 2);
      if (end !== -1) {
        checkLatex(str.slice(i + 2, end), context);
        i = end + 2;
        continue;
      }
    }
    if (str[i] === '$') {
      const end = str.indexOf('$', i + 1);
      if (end !== -1) {
        checkLatex(str.slice(i + 1, end), context);
        i = end + 1;
        continue;
      }
    }
    i++;
  }
}

function checkFn(expr, argName, sampleVals, ctx) {
  if (expr === undefined || expr === null) return;
  try {
    const fn = new Function(argName, `return (${expr});`);
    for (const v of sampleVals) {
      const res = fn(v);
      if (typeof res !== 'number' || Number.isNaN(res)) {
        plotErrors.push({ ctx, expr, error: `Invalid number at ${argName}=${v}: ${res}` });
        break;
      }
    }
  } catch (err) {
    plotErrors.push({ ctx, expr, error: err.message });
  }
}

// 1. Check points & structure
const taskEntries = Object.entries(TASKS_DATA);
if (taskEntries.length !== 8) {
  structureErrors.push(`Expected 8 tasks, got ${taskEntries.length}`);
}
const totalPoints = taskEntries.reduce((s, [, t]) => s + t.points, 0);
if (totalPoints !== 100) {
  structureErrors.push(`Total points = ${totalPoints}, expected 100`);
}
if (ALL_PROBLEMS.length < 96) {
  structureErrors.push(`Expected at least 96 problems, got ${ALL_PROBLEMS.length}`);
}
if (VARIANT_0_PROBLEMS.filter(Boolean).length !== 8) {
  structureErrors.push(`Expected 8 Variant 0 problems, got ${VARIANT_0_PROBLEMS.filter(Boolean).length}`);
}

for (const [num, task] of taskEntries) {
  const probs = task.problems || [];
  if (probs.length < 12) structureErrors.push(`Task ${num} has ${probs.length} problems, expected at least 12`);
  const v0Count = probs.filter((p) => p.isVariant0).length;
  const coreCount = probs.filter((p) => p.tier === 'core').length;
  const hardCount = probs.filter((p) => p.tier === 'hard').length;
  if (v0Count !== 1) structureErrors.push(`Task ${num} has ${v0Count} isVariant0, expected 1`);
  if (coreCount < 5) structureErrors.push(`Task ${num} has ${coreCount} core problems (< 5)`);
  if (hardCount < 4) structureErrors.push(`Task ${num} has ${hardCount} hard problems (< 4)`);

  // Check theory LaTeX
  checkMixedText(task.theory.overviewRu, `task${num} overview`);
  checkMixedText(task.examWeight80, `task${num} weight80`);
  checkMixedText(task.examWeight20, `task${num} weight20`);
  (task.theory.formulas || []).forEach((f, i) => {
    checkMixedText(f.nameRu, `task${num} formula ${i} nameRu`);
    checkLatex(f.latex, `task${num} formula ${i} latex`);
    checkMixedText(f.noteRu, `task${num} formula ${i} noteRu`);
  });
  (task.theory.algorithm || []).forEach((a, i) => {
    checkMixedText(a.title, `task${num} algo ${i} title`);
    checkMixedText(a.detailRu, `task${num} algo ${i} detail`);
    checkMixedText(a.example, `task${num} algo ${i} example`);
  });
  (task.theory.complications20 || []).forEach((c, i) => {
    checkMixedText(c.title, `task${num} comp ${i} title`);
    checkMixedText(c.trigger, `task${num} comp ${i} trigger`);
    checkMixedText(c.howToHandle, `task${num} comp ${i} how`);
    checkMixedText(c.miniExample, `task${num} comp ${i} ex`);
  });
  (task.theory.decisionTree || []).forEach((d, i) => {
    checkMixedText(d.question, `task${num} dtree ${i} q`);
    checkMixedText(d.yesAction, `task${num} dtree ${i} yes`);
    checkMixedText(d.noNext, `task${num} dtree ${i} no`);
  });
  (task.theory.traps || []).forEach((t, i) => {
    checkMixedText(t.title, `task${num} trap ${i} title`);
    checkMixedText(t.detailRu, `task${num} trap ${i} detail`);
  });

  // Check problems
  probs.forEach((p) => {
    if (!p.steps || p.steps.length < 5) {
      structureErrors.push(`Problem ${p.id} has ${p.steps?.length || 0} steps (< 5)`);
    }
    checkMixedText(p.statement, `${p.id} statement`);
    checkMixedText(p.hint, `${p.id} hint`);
    checkLatex(p.answer, `${p.id} answer`);
    (p.steps || []).forEach((s, si) => {
      checkMixedText(s.title, `${p.id} step ${si} title`);
      checkMixedText(s.explanation, `${p.id} step ${si} expl`);
      checkLatex(s.math, `${p.id} step ${si} math`);
    });

    // Plot validation
    if (p.plot) {
      const pl = p.plot;
      if (pl.kind === 'region-polar') {
        const midTh = (pl.thetaMin + pl.thetaMax) / 2;
        if (pl.rInExpr) checkFn(pl.rInExpr, 'theta', [pl.thetaMin, midTh, pl.thetaMax], `${p.id} rInExpr`);
        if (pl.rOutExpr) checkFn(pl.rOutExpr, 'theta', [pl.thetaMin, midTh, pl.thetaMax], `${p.id} rOutExpr`);
      } else if (pl.kind === 'region-xy') {
        const arg = pl.sliceMode === 'dx_dy' ? 'y' : 'x';
        const mid = (pl.tMin + pl.tMax) / 2;
        checkFn(pl.lowerExpr, arg, [pl.tMin, mid, pl.tMax], `${p.id} lowerExpr`);
        checkFn(pl.upperExpr, arg, [pl.tMin, mid, pl.tMax], `${p.id} upperExpr`);
        (pl.curves || []).forEach((c, ci) => {
          if (c.expr) checkFn(c.expr, 'x', [mid], `${p.id} curve ${ci} expr`);
          if (c.xExpr) checkFn(c.xExpr, 'y', [mid], `${p.id} curve ${ci} xExpr`);
        });
      } else if (pl.kind === 'vector3d') {
        const vals = [pl.t0, (pl.tMin + pl.tMax) / 2];
        ['xExpr', 'yExpr', 'zExpr', 'vxExpr', 'vyExpr', 'vzExpr', 'axExpr', 'ayExpr', 'azExpr'].forEach((k) => {
          if (pl[k]) checkFn(pl[k], 't', vals, `${p.id} ${k}`);
        });
      } else if (pl.kind === 'fourier') {
        checkFn(pl.fExpr, 'x', [-1.0, 0.0, 1.0], `${p.id} fExpr`);
        checkFn(pl.anExpr, 'n', [1, 2, 3, 4], `${p.id} anExpr`);
        checkFn(pl.bnExpr, 'n', [1, 2, 3, 4], `${p.id} bnExpr`);
      } else if (pl.kind === 'ode-solution') {
        const vn = pl.varName || 'x';
        const mid = (pl.xRange[0] + pl.xRange[1]) / 2;
        checkFn(pl.yExpr, vn, [pl.x0 ?? 0, mid], `${p.id} yExpr`);
        if (pl.ypExpr) checkFn(pl.ypExpr, vn, [pl.x0 ?? 0, mid], `${p.id} ypExpr`);
      } else if (pl.kind === 'interval-line') {
        if (!Array.isArray(pl.intervals) || pl.intervals.length === 0) {
          plotErrors.push({ ctx: p.id, expr: 'intervals', error: 'Empty intervals array' });
        }
      } else {
        plotErrors.push({ ctx: p.id, expr: pl.kind, error: 'Unknown plot kind' });
      }
    }
  });
}

// 2. Check Decision Trees LaTeX
DECISION_TREES.forEach((tr) => {
  (tr.branches || []).forEach((b, i) => {
    checkMixedText(b.q, `${tr.id} branch ${i} q`);
    checkMixedText(b.yes, `${tr.id} branch ${i} yes`);
    checkMixedText(b.no, `${tr.id} branch ${i} no`);
  });
  Object.values(tr.nodes || {}).forEach((nd) => {
    checkMixedText(nd.question, `${tr.id} node ${nd.id} q`);
    nd.choices.forEach((ch, ci) => {
      checkMixedText(ch.label, `${tr.id} node ${nd.id} ch ${ci}`);
      if (ch.result) {
        checkMixedText(ch.result.title, `${tr.id} res title`);
        checkLatex(ch.result.formula, `${tr.id} res formula`);
        checkMixedText(ch.result.explanation, `${tr.id} res expl`);
      }
    });
  });
});

// 3. Check Cheatsheets LaTeX
CHEATSHEETS.forEach((sh) => {
  sh.cards.forEach((c, ci) => {
    checkMixedText(c.title, `${sh.id} card ${ci} title`);
    c.rows.forEach((r, ri) => {
      checkMixedText(r.left, `${sh.id} card ${ci} row ${ri} left`);
      checkMixedText(r.right, `${sh.id} card ${ci} row ${ri} right`);
      checkMixedText(r.note, `${sh.id} card ${ci} row ${ri} note`);
    });
  });
});

// 4. Check Trainers LaTeX
CLASSIFY_DRILL.forEach((d) => {
  checkMixedText(d.prompt, `${d.id} prompt`);
  d.options.forEach((o, i) => checkMixedText(o, `${d.id} opt ${i}`));
  checkMixedText(d.why, `${d.id} why`);
});
FORMULA_DRILL.forEach((d) => {
  checkMixedText(d.prompt, `${d.id} prompt`);
  checkLatex(d.answerLatex, `${d.id} answerLatex`);
  d.options.forEach((o, i) => checkMixedText(o, `${d.id} opt ${i}`));
  checkMixedText(d.why, `${d.id} why`);
});
TRAP_DRILL.forEach((d) => {
  checkMixedText(d.statement, `${d.id} statement`);
  checkMixedText(d.trap, `${d.id} trap`);
  checkMixedText(d.fix, `${d.id} fix`);
});

// 5. Check Sibling Topics LaTeX
SIBLING_TOPICS.forEach((st) => {
  checkMixedText(st.overviewRu, `${st.id} overview`);
  (st.formulas || []).forEach((f, i) => {
    checkMixedText(f.nameRu, `${st.id} formula ${i} nameRu`);
    checkLatex(f.latex, `${st.id} formula ${i} latex`);
    checkMixedText(f.noteRu, `${st.id} formula ${i} noteRu`);
  });
  (st.examples || []).forEach((ex, ei) => {
    checkMixedText(ex.title, `${st.id} ex ${ei} title`);
    (ex.steps || []).forEach((s, si) => {
      checkMixedText(s.t, `${st.id} ex ${ei} step ${si} t`);
      checkLatex(s.m, `${st.id} ex ${ei} step ${si} m`);
    });
  });
});

console.log(`Total tasks: ${taskEntries.length} (Total points: ${totalPoints})`);
console.log(`Total problems: ${ALL_PROBLEMS.length} | Variant 0: ${VARIANT_0_PROBLEMS.filter(Boolean).length}`);
console.log(`Drills: classify=${CLASSIFY_DRILL.length}, formula=${FORMULA_DRILL.length}, trap=${TRAP_DRILL.length}`);
console.log(`Checked ${katexCount} LaTeX expressions.`);

if (structureErrors.length) {
  console.error('Structure errors:', structureErrors);
  process.exit(1);
}
if (katexErrors.length) {
  console.error('KaTeX errors:', katexErrors);
  process.exit(1);
}
if (plotErrors.length) {
  console.error('Plot errors:', plotErrors);
  process.exit(1);
}
console.log('ALL VALIDATIONS PASSED!');

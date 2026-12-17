import React, { useMemo, useState } from 'react';

function compileFn(expr, argName = 'theta') {
  if (!expr && expr !== 0) return () => 0;
  try {
    return new Function(argName, `return (${expr});`);
  } catch {
    return () => NaN;
  }
}

function fmtNum(v) {
  if (!Number.isFinite(v)) return '—';
  const rounded = Math.round(v * 100) / 100;
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

/* ─────────────── 1. Polar Region (Task 4) ─────────────── */
function RegionPolarSvg({ spec }) {
  const size = 310;
  const cx = size / 2;
  const cy = size / 2;
  const pad = 32;
  const rInnerConst = spec.rMin ?? 0;
  const rOuterConst = spec.rMax ?? 2;
  const maxR = spec.maxR || Math.max(rOuterConst * 1.15, 1.5);
  const scale = (size / 2 - pad) / maxR;
  const [sliceTh, setSliceTh] = useState((spec.thetaMin + spec.thetaMax) / 2);

  const fIn = useMemo(() => (spec.rInExpr ? compileFn(spec.rInExpr, 'theta') : () => rInnerConst), [spec.rInExpr, rInnerConst]);
  const fOut = useMemo(() => (spec.rOutExpr ? compileFn(spec.rOutExpr, 'theta') : () => rOuterConst), [spec.rOutExpr, rOuterConst]);

  const toXY = (r, th) => [cx + r * Math.cos(th) * scale, cy - r * Math.sin(th) * scale];

  const sectorPath = useMemo(() => {
    const n = 120;
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i <= n; i++) {
      const th = spec.thetaMin + (i / n) * (spec.thetaMax - spec.thetaMin);
      const ro = Math.max(0, fOut(th));
      const ri = Math.max(0, fIn(th));
      const [ox, oy] = toXY(ro, th);
      const [ix, iy] = toXY(ri, th);
      outerPts.push(`${ox.toFixed(2)},${oy.toFixed(2)}`);
      innerPts.unshift(`${ix.toFixed(2)},${iy.toFixed(2)}`);
    }
    return `M ${outerPts.join(' L ')} L ${innerPts.join(' L ')} Z`;
  }, [spec, scale, fIn, fOut]);

  const fullCircles = useMemo(() => {
    return (spec.guideCircles || []).map((c) => ({
      cx: cx + (c.cx || 0) * scale,
      cy: cy - (c.cy || 0) * scale,
      r: c.r * scale,
    }));
  }, [spec, scale]);

  const curIn = Math.max(0, fIn(sliceTh));
  const curOut = Math.max(0, fOut(sliceTh));
  const [ix, iy] = toXY(curIn, sliceTh);
  const [ox, oy] = toXY(curOut, sliceTh);

  return (
    <div className="plot-box">
      {spec.label && <div className="plot-title">{spec.label}</div>}
      <svg viewBox={`0 0 ${size} ${size}`} className="plot-svg" role="img" aria-label={spec.label || 'Polar region'}>
        {fullCircles.length > 0 ? (
          fullCircles.map((c, idx) => (
            <circle key={idx} cx={c.cx} cy={c.cy} r={c.r} className="plot-grid" fill="none" strokeDasharray="4 4" />
          ))
        ) : (
          <>
            <circle cx={cx} cy={cy} r={rOuterConst * scale} className="plot-grid" fill="none" strokeDasharray="4 4" />
            {rInnerConst > 0 && (
              <circle cx={cx} cy={cy} r={rInnerConst * scale} className="plot-grid" fill="none" strokeDasharray="4 4" />
            )}
          </>
        )}
        <line x1={pad - 8} y1={cy} x2={size - pad + 8} y2={cy} className="plot-axis" />
        <line x1={cx} y1={pad - 8} x2={cx} y2={size - pad + 8} className="plot-axis" />
        <path d={sectorPath} fill="#ec4899" fillOpacity="0.26" stroke="#ec4899" strokeWidth="2.2" />
        <line x1={ix} y1={iy} x2={ox} y2={oy} stroke="#f59e0b" strokeWidth="2.6" />
        {curIn > 0 && <circle cx={ix} cy={iy} r="3.5" fill="#f59e0b" />}
        <circle cx={ox} cy={oy} r="4.2" fill="#f59e0b" />
        <text x={size - pad + 10} y={cy + 4} className="plot-tick">x</text>
        <text x={cx + 5} y={pad - 6} className="plot-tick">y</text>
      </svg>
      <div className="plot-controls">
        <label className="plot-slider-row">
          <span className="plot-slider-label polar-lbl">θ = {fmtNum(sliceTh)} rad ({Math.round((sliceTh * 180) / Math.PI)}°)</span>
          <input
            type="range"
            min={spec.thetaMin}
            max={spec.thetaMax}
            step={Math.max(0.01, (spec.thetaMax - spec.thetaMin) / 100)}
            value={sliceTh}
            onChange={(e) => setSliceTh(parseFloat(e.target.value))}
          />
          <span className="plot-readout polar-readout">{fmtNum(curIn)} ≤ r ≤ {fmtNum(curOut)}</span>
        </label>
      </div>
    </div>
  );
}

/* ─────────────── 2. Cartesian Region D (Task 5) ─────────────── */
function RegionXySvg({ spec }) {
  const [slicePos, setSlicePos] = useState((spec.tMin + spec.tMax) / 2);
  const size = 310;
  const pad = 34;
  const [xMin, xMax] = spec.xRange;
  const [yMin, yMax] = spec.yRange;

  const toSX = (x) => pad + ((x - xMin) / (xMax - xMin)) * (size - 2 * pad);
  const toSY = (y) => size - pad - ((y - yMin) / (yMax - yMin)) * (size - 2 * pad);

  const argName = spec.sliceMode === 'dx_dy' ? 'y' : 'x';
  const lowerFn = useMemo(() => compileFn(spec.lowerExpr, argName), [spec.lowerExpr, argName]);
  const upperFn = useMemo(() => compileFn(spec.upperExpr, argName), [spec.upperExpr, argName]);

  const fillPath = useMemo(() => {
    const n = 120;
    const topPts = [];
    const botPts = [];
    for (let i = 0; i <= n; i++) {
      const t = spec.tMin + (i / n) * (spec.tMax - spec.tMin);
      const l = lowerFn(t);
      const u = upperFn(t);
      if (!Number.isFinite(l) || !Number.isFinite(u)) continue;
      if (spec.sliceMode === 'dx_dy') {
        topPts.push(`${toSX(u).toFixed(2)},${toSY(t).toFixed(2)}`);
        botPts.unshift(`${toSX(l).toFixed(2)},${toSY(t).toFixed(2)}`);
      } else {
        topPts.push(`${toSX(t).toFixed(2)},${toSY(u).toFixed(2)}`);
        botPts.unshift(`${toSX(t).toFixed(2)},${toSY(l).toFixed(2)}`);
      }
    }
    return topPts.length > 1 ? `M ${topPts.join(' L ')} L ${botPts.join(' L ')} Z` : '';
  }, [spec, lowerFn, upperFn]);

  const curvePaths = useMemo(() => {
    return (spec.curves || []).map((c) => {
      if (c.vLine !== undefined) {
        return {
          ...c,
          d: `M ${toSX(c.vLine).toFixed(2)},${toSY(c.yMin ?? yMin).toFixed(2)} L ${toSX(c.vLine).toFixed(2)},${toSY(c.yMax ?? yMax).toFixed(2)}`,
        };
      }
      if (c.hLine !== undefined) {
        return {
          ...c,
          d: `M ${toSX(c.xMin ?? xMin).toFixed(2)},${toSY(c.hLine).toFixed(2)} L ${toSX(c.xMax ?? xMax).toFixed(2)},${toSY(c.hLine).toFixed(2)}`,
        };
      }
      if (c.xExpr) {
        const fn = compileFn(c.xExpr, 'y');
        const cMin = c.yMin ?? yMin;
        const cMax = c.yMax ?? yMax;
        const pts = [];
        for (let i = 0; i <= 100; i++) {
          const y = cMin + (i / 100) * (cMax - cMin);
          const x = fn(y);
          if (Number.isFinite(x) && x >= xMin - 2 && x <= xMax + 2) {
            pts.push(`${toSX(x).toFixed(2)},${toSY(y).toFixed(2)}`);
          }
        }
        return { ...c, d: pts.length > 1 ? 'M ' + pts.join(' L ') : '' };
      }
      const fn = compileFn(c.expr, 'x');
      const cMin = c.xMin ?? xMin;
      const cMax = c.xMax ?? xMax;
      const pts = [];
      let segs = [];
      for (let i = 0; i <= 100; i++) {
        const x = cMin + (i / 100) * (cMax - cMin);
        const y = fn(x);
        if (Number.isFinite(y) && y >= yMin - 3 && y <= yMax + 3) {
          pts.push(`${toSX(x).toFixed(2)},${toSY(y).toFixed(2)}`);
        } else {
          if (pts.length > 1) segs.push('M ' + pts.join(' L '));
          pts.length = 0;
        }
      }
      if (pts.length > 1) segs.push('M ' + pts.join(' L '));
      return { ...c, d: segs.join(' ') };
    });
  }, [spec, xMin, xMax, yMin, yMax]);

  const sl = lowerFn(slicePos);
  const su = upperFn(slicePos);

  return (
    <div className="plot-box">
      {spec.label && <div className="plot-title">{spec.label}</div>}
      <svg viewBox={`0 0 ${size} ${size}`} className="plot-svg" role="img" aria-label={spec.label || 'Region D'}>
        <defs>
          <clipPath id={`clip-${spec.label?.replace(/\W+/g, '') || 'xy'}`}>
            <rect x={pad - 4} y={pad - 4} width={size - 2 * pad + 8} height={size - 2 * pad + 8} />
          </clipPath>
        </defs>
        {yMin <= 0 && yMax >= 0 && (
          <line x1={pad - 8} y1={toSY(0)} x2={size - pad + 8} y2={toSY(0)} className="plot-axis" />
        )}
        {xMin <= 0 && xMax >= 0 && (
          <line x1={toSX(0)} y1={pad - 8} x2={toSX(0)} y2={size - pad + 8} className="plot-axis" />
        )}
        <text x={size - pad + 10} y={yMin <= 0 && yMax >= 0 ? toSY(0) + 4 : size - pad} className="plot-tick">x</text>
        <text x={xMin <= 0 && xMax >= 0 ? toSX(0) + 5 : pad} y={pad - 6} className="plot-tick">y</text>

        <g clipPath={`url(#clip-${spec.label?.replace(/\W+/g, '') || 'xy'})`}>
          {fillPath && <path d={fillPath} fill="#10b981" fillOpacity="0.25" stroke="none" />}
          {curvePaths.map((c, idx) => (
            <path key={idx} d={c.d} fill="none" stroke={c.color || '#6366f1'} strokeWidth="2.2" />
          ))}
        </g>

        {Number.isFinite(sl) && Number.isFinite(su) && (
          spec.sliceMode === 'dx_dy' ? (
            <line x1={toSX(sl)} y1={toSY(slicePos)} x2={toSX(su)} y2={toSY(slicePos)} stroke="#f59e0b" strokeWidth="3" />
          ) : (
            <line x1={toSX(slicePos)} y1={toSY(sl)} x2={toSX(slicePos)} y2={toSY(su)} stroke="#f59e0b" strokeWidth="3" />
          )
        )}

        {(spec.points || []).map(([px, py], i) => (
          <g key={i}>
            <circle cx={toSX(px)} cy={toSY(py)} r="4" fill="#f59e0b" stroke="#fff" strokeWidth="1.2" />
            <text x={toSX(px) + 5} y={toSY(py) - 5} className="plot-tick">
              ({fmtNum(px)},{fmtNum(py)})
            </text>
          </g>
        ))}
      </svg>
      <div className="plot-controls">
        <div className="plot-slider-row">
          <span className="plot-slider-label xy-lbl">{spec.sliceMode === 'dx_dy' ? 'y' : 'x'} = {fmtNum(slicePos)}</span>
          <input
            type="range"
            min={spec.tMin}
            max={spec.tMax}
            step={Math.max(0.01, (spec.tMax - spec.tMin) / 100)}
            value={slicePos}
            onChange={(e) => setSlicePos(parseFloat(e.target.value))}
          />
          <span className="plot-readout xy-readout">
            {spec.sliceMode === 'dx_dy' ? `${fmtNum(sl)} ≤ x ≤ ${fmtNum(su)}` : `${fmtNum(sl)} ≤ y ≤ ${fmtNum(su)}`}
          </span>
        </div>
        <div className="plot-legend">
          {(spec.curves || []).map((c, i) => (
            <span key={i} className="legend-item">
              <span className="legend-dot" style={{ background: c.color || '#6366f1' }} />
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── 3. 3D Space Curve, Tangent & Arc Length (Tasks 6 & 7) ─────────────── */
function Vector3DSvg({ spec }) {
  const [tVal, setTVal] = useState(spec.t0);
  const [azimuthDeg, setAzimuthDeg] = useState(32);
  const size = 320;
  const fx = useMemo(() => compileFn(spec.xExpr, 't'), [spec.xExpr]);
  const fy = useMemo(() => compileFn(spec.yExpr, 't'), [spec.yExpr]);
  const fz = useMemo(() => compileFn(spec.zExpr, 't'), [spec.zExpr]);
  const fvx = useMemo(() => compileFn(spec.vxExpr, 't'), [spec.vxExpr]);
  const fvy = useMemo(() => compileFn(spec.vyExpr, 't'), [spec.vyExpr]);
  const fvz = useMemo(() => compileFn(spec.vzExpr, 't'), [spec.vzExpr]);
  const fax = useMemo(() => (spec.axExpr ? compileFn(spec.axExpr, 't') : () => 0), [spec.axExpr]);
  const fay = useMemo(() => (spec.ayExpr ? compileFn(spec.ayExpr, 't') : () => 0), [spec.ayExpr]);
  const faz = useMemo(() => (spec.azExpr ? compileFn(spec.azExpr, 't') : () => 0), [spec.azExpr]);

  const az = (azimuthDeg * Math.PI) / 180;
  const proj = (x, y, z) => {
    const u = y * Math.cos(az) - x * Math.sin(az);
    const v = z - 0.36 * (x * Math.cos(az) + y * Math.sin(az));
    return [u, v];
  };

  const { pts, arcPts, cxD, cyD, scale, axisReach } = useMemo(() => {
    const raw = [];
    const rawArc = [];
    let mnU = 0, mxU = 0, mnV = 0, mxV = 0, maxCoord = 2.5;
    for (let i = 0; i <= 150; i++) {
      const t = spec.tMin + (i / 150) * (spec.tMax - spec.tMin);
      const x = fx(t), y = fy(t), z = fz(t);
      if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z) && Math.abs(x) < 40 && Math.abs(y) < 40 && Math.abs(z) < 40) {
        const [u, v] = proj(x, y, z);
        raw.push([u, v]);
        mnU = Math.min(mnU, u); mxU = Math.max(mxU, u);
        mnV = Math.min(mnV, v); mxV = Math.max(mxV, v);
        maxCoord = Math.max(maxCoord, Math.abs(x), Math.abs(y), Math.abs(z));
        if (spec.highlightArc && t >= spec.highlightArc[0] && t <= spec.highlightArc[1]) {
          rawArc.push([u, v]);
        }
      }
    }
    const span = Math.max(mxU - mnU, mxV - mnV, 3);
    return {
      pts: raw,
      arcPts: rawArc,
      cxD: (mnU + mxU) / 2,
      cyD: (mnV + mxV) / 2,
      scale: (size - 72) / span,
      axisReach: Math.min(Math.max(2.2, maxCoord * 0.65), 6),
    };
  }, [spec, fx, fy, fz, azimuthDeg]);

  const toS = (u, v) => [size / 2 + (u - cxD) * scale, size / 2 - (v - cyD) * scale];
  const [ox, oy] = toS(0, 0);
  const [axX, ayX] = toS(...proj(axisReach, 0, 0));
  const [axY, ayY] = toS(...proj(0, axisReach, 0));
  const [axZ, ayZ] = toS(...proj(0, 0, axisReach));

  const px = fx(tVal), py = fy(tVal), pz = fz(tVal);
  const vx = fvx(tVal), vy = fvy(tVal), vz = fvz(tVal);
  const ax = fax(tVal), ay = fay(tVal), azVal = faz(tVal);
  const [pu, pv] = proj(px, py, pz);
  const [psx, psy] = toS(pu, pv);
  const [vu, vv] = proj(vx, vy, vz);
  const [au, av] = proj(ax, ay, azVal);
  const vMag = Math.hypot(vu, vv) || 1;
  const aMag = Math.hypot(au, av) || 1;
  const maxPx = 64;
  const vFactor = Math.min(1, maxPx / (vMag * scale));
  const aFactor = Math.min(1, maxPx / (aMag * scale));

  // Optional tangent line at fixed t0
  let tanCoords = null;
  if (spec.showTangent) {
    const p0x = fx(spec.t0), p0y = fy(spec.t0), p0z = fz(spec.t0);
    const v0x = fvx(spec.t0), v0y = fvy(spec.t0), v0z = fvz(spec.t0);
    const v0Norm = Math.hypot(v0x, v0y, v0z) || 1;
    const stepT = (axisReach * 0.7) / v0Norm;
    const [tu1, tv1] = proj(p0x - v0x * stepT, p0y - v0y * stepT, p0z - v0z * stepT);
    const [tu2, tv2] = proj(p0x + v0x * stepT, p0y + v0y * stepT, p0z + v0z * stepT);
    const [p0u, p0v] = proj(p0x, p0y, p0z);
    tanCoords = { s1: toS(tu1, tv1), s2: toS(tu2, tv2), p0: toS(p0u, p0v) };
  }

  const pathD = pts.length > 1 ? 'M ' + pts.map(([u, v]) => toS(u, v).map((n) => n.toFixed(1)).join(',')).join(' L ') : '';
  const arcD = arcPts.length > 1 ? 'M ' + arcPts.map(([u, v]) => toS(u, v).map((n) => n.toFixed(1)).join(',')).join(' L ') : '';

  return (
    <div className="plot-box">
      {spec.label && <div className="plot-title">{spec.label}</div>}
      <svg viewBox={`0 0 ${size} ${size}`} className="plot-svg" role="img" aria-label={spec.label || '3D vector curve'}>
        <defs>
          <marker id="arrow-v3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#06b6d4" />
          </marker>
          <marker id="arrow-a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
          </marker>
        </defs>
        <line x1={ox} y1={oy} x2={axX} y2={ayX} className="plot-axis" strokeDasharray="3 3" />
        <line x1={ox} y1={oy} x2={axY} y2={ayY} className="plot-axis" strokeDasharray="3 3" />
        <line x1={ox} y1={oy} x2={axZ} y2={ayZ} className="plot-axis" strokeDasharray="3 3" />
        <text x={axX - 10} y={ayX + 10} className="plot-tick">x</text>
        <text x={axY + 4} y={ayY + 4} className="plot-tick">y</text>
        <text x={axZ + 4} y={ayZ - 4} className="plot-tick">z</text>

        <path d={pathD} fill="none" stroke="#6366f1" strokeWidth="2.1" strokeOpacity={arcD ? '0.4' : '1'} />
        {arcD && <path d={arcD} fill="none" stroke="#10b981" strokeWidth="3.4" />}

        {tanCoords && (
          <g>
            <line
              x1={tanCoords.s1[0]} y1={tanCoords.s1[1]}
              x2={tanCoords.s2[0]} y2={tanCoords.s2[1]}
              stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3"
            />
            <circle cx={tanCoords.p0[0]} cy={tanCoords.p0[1]} r="3.5" fill="#f59e0b" />
          </g>
        )}

        {Number.isFinite(psx) && Number.isFinite(psy) && (
          <g>
            {(Math.hypot(vx, vy, vz) > 1e-6) && (
              <line x1={psx} y1={psy} x2={psx + vu * scale * vFactor} y2={psy - vv * scale * vFactor} stroke="#06b6d4" strokeWidth="2.4" markerEnd="url(#arrow-v3)" />
            )}
            {spec.axExpr && (Math.hypot(ax, ay, azVal) > 1e-6) && (
              <line x1={psx} y1={psy} x2={psx + au * scale * aFactor} y2={psy - av * scale * aFactor} stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#arrow-a3)" />
            )}
            <circle cx={psx} cy={psy} r="4.8" fill="#f59e0b" stroke="#fff" strokeWidth="1.2" />
          </g>
        )}
      </svg>
      <div className="plot-controls">
        <div className="plot-slider-row">
          <span className="plot-slider-label vec-lbl">t = {fmtNum(tVal)}</span>
          <input
            type="range"
            min={spec.tMin}
            max={spec.tMax}
            step={Math.max(0.01, (spec.tMax - spec.tMin) / 140)}
            value={tVal}
            onChange={(e) => setTVal(parseFloat(e.target.value))}
          />
          <button type="button" className="mini-btn vec-reset-btn" onClick={() => setTVal(spec.t0)}>
            t₀={fmtNum(spec.t0)}
          </button>
        </div>
        <div className="plot-slider-row">
          <span className="plot-slider-label vec-lbl">Ракурс: {azimuthDeg}°</span>
          <input
            type="range"
            min="-45"
            max="120"
            step="2"
            value={azimuthDeg}
            onChange={(e) => setAzimuthDeg(parseInt(e.target.value, 10))}
          />
          <span className="vec-reset-spacer" aria-hidden="true" />
        </div>
        <div className="plot-legend">
          <span className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }} />r = ⟨{fmtNum(px)}, {fmtNum(py)}, {fmtNum(pz)}⟩</span>
          <span className="legend-item"><span className="legend-dot" style={{ background: '#06b6d4' }} />v = ⟨{fmtNum(vx)}, {fmtNum(vy)}, {fmtNum(vz)}⟩</span>
          {spec.axExpr && <span className="legend-item"><span className="legend-dot" style={{ background: '#f43f5e' }} />a = ⟨{fmtNum(ax)}, {fmtNum(ay)}, {fmtNum(azVal)}⟩</span>}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── 4. Fourier Series Periodic Graph + Dirichlet + S_N(x) (Task 8) ─────────────── */
function FourierSvg({ spec }) {
  const harmonicsOpts = [0, 1, 2, 3, 5, 10, 20];
  const [nHarm, setNHarm] = useState(5);
  const w = 480;
  const h = 250;
  const padX = 36;
  const padY = 28;

  const l = spec.l || Math.PI;
  const xMin = spec.xMin ?? -3 * l;
  const xMax = spec.xMax ?? 3 * l;

  const fBase = useMemo(() => compileFn(spec.fExpr, 'x'), [spec.fExpr]);
  const fAn = useMemo(() => compileFn(spec.anExpr || '0', 'n'), [spec.anExpr]);
  const fBn = useMemo(() => compileFn(spec.bnExpr || '0', 'n'), [spec.bnExpr]);

  // Periodically wrap x into (-l, l]
  const fPeriodic = (x) => {
    const period = 2 * l;
    let xr = ((x + l) % period + period) % period - l;
    if (Math.abs(xr + l) < 1e-9) xr = l;
    return fBase(xr);
  };

  const { fSegs, sumD, yMin, yMax, ticksX } = useMemo(() => {
    const samples = 420;
    let mnY = spec.yRange?.[0] ?? -1;
    let mxY = spec.yRange?.[1] ?? 4;

    const rawF = [];
    const rawS = [];
    for (let i = 0; i <= samples; i++) {
      const x = xMin + (i / samples) * (xMax - xMin);
      const y = fPeriodic(x);
      let s = (spec.a0 || 0) / 2;
      for (let n = 1; n <= nHarm; n++) {
        const an = fAn(n);
        const bn = fBn(n);
        const ang = (n * Math.PI * x) / l;
        if (Number.isFinite(an)) s += an * Math.cos(ang);
        if (Number.isFinite(bn)) s += bn * Math.sin(ang);
      }
      if (Number.isFinite(y)) {
        mnY = Math.min(mnY, y);
        mxY = Math.max(mxY, y);
      }
      if (Number.isFinite(s)) {
        mnY = Math.min(mnY, s);
        mxY = Math.max(mxY, s);
      }
      rawF.push([x, y]);
      rawS.push([x, s]);
    }
    const yPad = Math.max(0.6, (mxY - mnY) * 0.16);
    const yLo = spec.yRange?.[0] ?? mnY - yPad;
    const yHi = spec.yRange?.[1] ?? mxY + yPad;

    const sx = (x) => padX + ((x - xMin) / (xMax - xMin)) * (w - 2 * padX);
    const sy = (y) => h - padY - ((y - yLo) / (yHi - yLo)) * (h - 2 * padY);

    // Split f(x) at jump discontinuities so we don't draw vertical lines across jumps
    const segs = [];
    let cur = [];
    for (let i = 0; i < rawF.length; i++) {
      const [x, y] = rawF[i];
      if (!Number.isFinite(y)) {
        if (cur.length > 1) segs.push('M ' + cur.join(' L '));
        cur = [];
        continue;
      }
      if (i > 0 && Number.isFinite(rawF[i - 1][1]) && Math.abs(y - rawF[i - 1][1]) > (yHi - yLo) * 0.25) {
        if (cur.length > 1) segs.push('M ' + cur.join(' L '));
        cur = [];
      }
      cur.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
    }
    if (cur.length > 1) segs.push('M ' + cur.join(' L '));

    const sPts = rawS
      .filter(([, y]) => Number.isFinite(y))
      .map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
    const sD = sPts.length > 1 ? 'M ' + sPts.join(' L ') : '';

    const kStart = Math.ceil(xMin / l);
    const kEnd = Math.floor(xMax / l);
    const tks = [];
    const lSym = Math.abs(l - Math.PI) < 1e-4 ? 'π' : fmtNum(l);
    for (let k = kStart; k <= kEnd; k++) {
      const lbl = k === 0 ? '0' : k === 1 ? lSym : k === -1 ? `-${lSym}` : `${k}${lSym}`;
      tks.push({ x: k * l, lbl });
    }

    return { fSegs: segs, sumD: sD, yMin: yLo, yMax: yHi, ticksX: tks };
  }, [spec, nHarm, l, xMin, xMax, fBase, fAn, fBn]);

  const toSX = (x) => padX + ((x - xMin) / (xMax - xMin)) * (w - 2 * padX);
  const toSY = (y) => h - padY - ((y - yMin) / (yMax - yMin)) * (h - 2 * padY);

  // Repeat Dirichlet jump markers across visible periods
  const jumpMarkers = useMemo(() => {
    const out = [];
    const baseJumps = spec.jumps || [];
    const period = 2 * l;
    for (let shift = -2; shift <= 2; shift++) {
      for (const j of baseJumps) {
        const xVal = j.x + shift * period;
        if (xVal >= xMin - 0.01 && xVal <= xMax + 0.01) {
          out.push({ x: xVal, leftY: j.leftY, rightY: j.rightY, midY: (j.leftY + j.rightY) / 2 });
        }
      }
    }
    return out;
  }, [spec.jumps, l, xMin, xMax]);

  return (
    <div className="plot-box wide">
      {spec.label && <div className="plot-title">{spec.label}</div>}
      <svg viewBox={`0 0 ${w} ${h}`} className="plot-svg" role="img" aria-label={spec.label || 'Fourier series graph'}>
        {ticksX.map((tk) => (
          <g key={tk.lbl}>
            <line x1={toSX(tk.x)} y1={padY} x2={toSX(tk.x)} y2={h - padY} className="plot-grid" strokeDasharray="3 3" />
            <text x={toSX(tk.x)} y={h - padY + 13} textAnchor="middle" className="plot-tick">{tk.lbl}</text>
          </g>
        ))}

        {yMin <= 0 && yMax >= 0 && (
          <line x1={padX - 10} y1={toSY(0)} x2={w - padX + 10} y2={toSY(0)} className="plot-axis" />
        )}
        <line x1={toSX(0)} y1={padY - 8} x2={toSX(0)} y2={h - padY + 6} className="plot-axis" />

        {/* Exact periodic function */}
        {fSegs.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#6366f1" strokeWidth="2.5" />
        ))}

        {/* Partial sum S_N(x) */}
        {nHarm > 0 && sumD && (
          <path d={sumD} fill="none" stroke="#f59e0b" strokeWidth="1.9" strokeOpacity="0.92" />
        )}

        {/* Jump hollow circles & Dirichlet midpoint solid dots */}
        {jumpMarkers.map((m, idx) => (
          <g key={idx}>
            <circle cx={toSX(m.x)} cy={toSY(m.leftY)} r="3.4" fill="var(--bg-elev)" stroke="#6366f1" strokeWidth="1.8" />
            <circle cx={toSX(m.x)} cy={toSY(m.rightY)} r="3.4" fill="var(--bg-elev)" stroke="#6366f1" strokeWidth="1.8" />
            <circle cx={toSX(m.x)} cy={toSY(m.midY)} r="4.2" fill="#10b981" stroke="#fff" strokeWidth="1.1" />
          </g>
        ))}
      </svg>
      <div className="plot-controls">
        <div className="plot-slider-row">
          <span className="plot-slider-label fourier-lbl">Частичная сумма S_N(x): N = {nHarm}</span>
          <input
            type="range"
            min="0"
            max={harmonicsOpts.length - 1}
            step="1"
            value={harmonicsOpts.indexOf(nHarm)}
            onChange={(e) => setNHarm(harmonicsOpts[parseInt(e.target.value, 10)])}
          />
          <span className="plot-readout fourier-readout">Период = {Math.abs(l - Math.PI) < 1e-4 ? '2π' : fmtNum(2 * l)}</span>
        </div>
        <div className="plot-legend">
          <span className="legend-item"><span className="legend-dot" style={{ background: '#6366f1' }} />f(x) (периодич. продолжение)</span>
          <span className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }} />S_{nHarm}(x)</span>
          <span className="legend-item"><span className="legend-dot" style={{ background: '#10b981' }} />Точки Дирихле (среднее скачка)</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── 5. Interval of Convergence Number Line (Task 3) ─────────────── */
function IntervalLineSvg({ spec }) {
  const items = spec.intervals || [];
  const rowH = 66;
  const w = 460;
  const h = Math.max(80, items.length * rowH + 16);
  const padX = 46;

  return (
    <div className="plot-box wide">
      {spec.label && <div className="plot-title">{spec.label}</div>}
      <svg viewBox={`0 0 ${w} ${h}`} className="plot-svg" role="img" aria-label={spec.label || 'Interval of convergence'}>
        {items.map((it, idx) => {
          const cy = 34 + idx * rowH;
          if (it.kind === 'all') {
            return (
              <g key={idx}>
                {it.label && <text x={8} y={cy - 16} className="plot-tick" style={{ fontWeight: 700 }}>{it.label}</text>}
                <line x1={padX} y1={cy} x2={w - padX} y2={cy} stroke="#10b981" strokeWidth="4" />
                <text x={padX - 24} y={cy + 4} className="plot-tick">-∞</text>
                <text x={w - padX + 8} y={cy + 4} className="plot-tick">+∞</text>
                <circle cx={w / 2} cy={cy} r="3.5" fill="#6366f1" />
                <text x={w / 2} y={cy + 16} textAnchor="middle" className="plot-tick">center a = {it.centerLabel ?? fmtNum(it.center)} (R = ∞)</text>
              </g>
            );
          }
          if (it.kind === 'point') {
            return (
              <g key={idx}>
                {it.label && <text x={8} y={cy - 16} className="plot-tick" style={{ fontWeight: 700 }}>{it.label}</text>}
                <line x1={padX} y1={cy} x2={w - padX} y2={cy} className="plot-axis" />
                <circle cx={w / 2} cy={cy} r="5.5" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
                <text x={w / 2} y={cy + 17} textAnchor="middle" className="plot-tick">
                  Only x = {it.centerLabel ?? fmtNum(it.center)} (R = 0)
                </text>
              </g>
            );
          }
          const span = Math.max(0.5, it.right - it.left);
          const lo = it.left - span * 0.28;
          const hi = it.right + span * 0.28;
          const toX = (v) => padX + ((v - lo) / (hi - lo)) * (w - 2 * padX);
          const lx = toX(it.left);
          const rx = toX(it.right);
          const cx = toX(it.center);
          return (
            <g key={idx}>
              {it.label && <text x={8} y={cy - 18} className="plot-tick" style={{ fontWeight: 700 }}>{it.label}</text>}
              <line x1={padX - 10} y1={cy} x2={w - padX + 10} y2={cy} className="plot-axis" />
              <line x1={lx} y1={cy} x2={rx} y2={cy} stroke="#10b981" strokeWidth="4.2" />
              {/* Center marker */}
              <line x1={cx} y1={cy - 5} x2={cx} y2={cy + 5} stroke="#6366f1" strokeWidth="2" />
              <text x={cx} y={cy - 9} textAnchor="middle" className="plot-tick">a={it.centerLabel ?? fmtNum(it.center)}</text>
              {/* Left endpoint */}
              <circle
                cx={lx}
                cy={cy}
                r="5.2"
                fill={it.leftClosed ? '#10b981' : 'var(--bg-elev)'}
                stroke={it.leftClosed ? '#10b981' : '#f43f5e'}
                strokeWidth="2.4"
              />
              <text x={lx} y={cy + 17} textAnchor="middle" className="plot-tick">
                {it.leftLabel ?? fmtNum(it.left)} {it.leftClosed ? '(conv)' : '(div)'}
              </text>
              {it.leftTest && (
                <text x={lx} y={cy - 10} textAnchor="middle" className="plot-tick">{it.leftTest}</text>
              )}
              {/* Right endpoint */}
              <circle
                cx={rx}
                cy={cy}
                r="5.2"
                fill={it.rightClosed ? '#10b981' : 'var(--bg-elev)'}
                stroke={it.rightClosed ? '#10b981' : '#f43f5e'}
                strokeWidth="2.4"
              />
              <text x={rx} y={cy + 17} textAnchor="middle" className="plot-tick">
                {it.rightLabel ?? fmtNum(it.right)} {it.rightClosed ? '(conv)' : '(div)'}
              </text>
              {it.rightTest && (
                <text x={rx} y={cy - 10} textAnchor="middle" className="plot-tick">{it.rightTest}</text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ─────────────── 6. ODE Solution & Initial Conditions Plot (Tasks 1 & 2) ─────────────── */
function OdeSolutionSvg({ spec }) {
  const varName = spec.varName || 'x';
  const w = 420;
  const h = 230;
  const padX = 38;
  const padY = 26;
  const [xMin, xMax] = spec.xRange;

  const fy = useMemo(() => compileFn(spec.yExpr, varName), [spec.yExpr, varName]);
  const fyp = useMemo(() => (spec.ypExpr ? compileFn(spec.ypExpr, varName) : null), [spec.ypExpr, varName]);

  const { ptsY, ptsYp, yMin, yMax } = useMemo(() => {
    const rawY = [];
    const rawYp = [];
    let mn = spec.yRange?.[0] ?? Infinity;
    let mx = spec.yRange?.[1] ?? -Infinity;
    const autoY = !spec.yRange;
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      const y = fy(x);
      if (Number.isFinite(y) && Math.abs(y) < 1e4) {
        rawY.push([x, y]);
        if (autoY) { mn = Math.min(mn, y); mx = Math.max(mx, y); }
      }
      if (fyp) {
        const yp = fyp(x);
        if (Number.isFinite(yp) && Math.abs(yp) < 1e4) {
          rawYp.push([x, yp]);
          if (autoY) { mn = Math.min(mn, yp); mx = Math.max(mx, yp); }
        }
      }
    }
    if (!Number.isFinite(mn)) { mn = -2; mx = 2; }
    const pad = autoY ? Math.max(0.5, (mx - mn) * 0.14) : 0;
    return { ptsY: rawY, ptsYp: rawYp, yMin: mn - pad, yMax: mx + pad };
  }, [spec, xMin, xMax, fy, fyp]);

  const toSX = (x) => padX + ((x - xMin) / (xMax - xMin)) * (w - 2 * padX);
  const toSY = (y) => h - padY - ((y - yMin) / (yMax - yMin)) * (h - 2 * padY);

  const pathY = ptsY.length > 1 ? 'M ' + ptsY.map(([x, y]) => `${toSX(x).toFixed(1)},${toSY(y).toFixed(1)}`).join(' L ') : '';
  const pathYp = ptsYp.length > 1 ? 'M ' + ptsYp.map(([x, y]) => `${toSX(x).toFixed(1)},${toSY(y).toFixed(1)}`).join(' L ') : '';

  const x0 = spec.x0 ?? 0;
  const y0 = fy(x0);
  const dxSlope = (xMax - xMin) * 0.14;

  return (
    <div className="plot-box wide">
      {spec.label && <div className="plot-title">{spec.label}</div>}
      <svg viewBox={`0 0 ${w} ${h}`} className="plot-svg" role="img" aria-label={spec.label || 'ODE solution'}>
        <defs>
          <clipPath id={`clip-ode-${varName}-${x0}`}>
            <rect x={padX - 2} y={padY - 2} width={w - 2 * padX + 4} height={h - 2 * padY + 4} />
          </clipPath>
        </defs>
        {yMin <= 0 && yMax >= 0 && (
          <line x1={padX - 8} y1={toSY(0)} x2={w - padX + 8} y2={toSY(0)} className="plot-axis" />
        )}
        {xMin <= 0 && xMax >= 0 && (
          <line x1={toSX(0)} y1={padY - 8} x2={toSX(0)} y2={h - padY + 8} className="plot-axis" />
        )}
        <text x={w - padX + 10} y={yMin <= 0 && yMax >= 0 ? toSY(0) + 4 : h - padY} className="plot-tick">{varName}</text>
        <text x={xMin <= 0 && xMax >= 0 ? toSX(0) + 5 : padX} y={padY - 6} className="plot-tick">y</text>

        <g clipPath={`url(#clip-ode-${varName}-${x0})`}>
          {pathYp && <path d={pathYp} fill="none" stroke="#8b5cf6" strokeWidth="1.9" strokeDasharray="5 4" />}
          {pathY && <path d={pathY} fill="none" stroke="#6366f1" strokeWidth="2.6" />}
          {Number.isFinite(spec.dy0) && Number.isFinite(y0) && (
            <line
              x1={toSX(x0 - dxSlope)}
              y1={toSY(y0 - spec.dy0 * dxSlope)}
              x2={toSX(x0 + dxSlope)}
              y2={toSY(y0 + spec.dy0 * dxSlope)}
              stroke="#f59e0b"
              strokeWidth="2.2"
            />
          )}
        </g>
        {Number.isFinite(y0) && (
          <g>
            <circle cx={toSX(x0)} cy={toSY(y0)} r="4.8" fill="#f59e0b" stroke="#fff" strokeWidth="1.3" />
            <text x={toSX(x0) + 7} y={toSY(y0) - 6} className="plot-tick">
              ({fmtNum(x0)}, {fmtNum(y0)})
            </text>
          </g>
        )}
      </svg>
      <div className="plot-legend" style={{ marginTop: 6 }}>
        <span className="legend-item"><span className="legend-dot" style={{ background: '#6366f1' }} />y({varName}) — решение IVP</span>
        {pathYp && <span className="legend-item"><span className="legend-dot" style={{ background: '#8b5cf6' }} />y_p({varName}) — частное</span>}
        {Number.isFinite(spec.dy0) && <span className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }} />Наклон y'({fmtNum(x0)}) = {fmtNum(spec.dy0)}</span>}
      </div>
    </div>
  );
}

export default function MathPlot({ plot }) {
  if (!plot) return null;
  if (plot.kind === 'region-polar') return <RegionPolarSvg spec={plot} />;
  if (plot.kind === 'region-xy') return <RegionXySvg spec={plot} />;
  if (plot.kind === 'vector3d') return <Vector3DSvg spec={plot} />;
  if (plot.kind === 'fourier') return <FourierSvg spec={plot} />;
  if (plot.kind === 'interval-line') return <IntervalLineSvg spec={plot} />;
  if (plot.kind === 'ode-solution') return <OdeSolutionSvg spec={plot} />;
  return null;
}

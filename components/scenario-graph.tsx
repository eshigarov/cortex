"use client";

export type ScenarioGraphCfg = {
  object: string;
  event: string;
  metric: string;
  decision: string;
  alt?: string;
  person: string;
  doc: string;
  outcome: string;
};

const T = {
  bg: "#0c0e12",
  grid: "rgba(255,255,255,0.05)",
  fg: "#f4f2ef",
  dim: "#9aa0a6",
  faint: "#6f7278",
  edge: "rgba(255,255,255,0.16)",
  accent: "#ff7a45",
  accentSoft: "#ffb08a",
  obj: "#e8e5e0",
  evt: "#ff7a45",
  met: "#6f8cff",
  dec: "#ff7a45",
  per: "#ffb26b",
  doc: "#8c8f96",
};

function Node({
  x, y, r, fill, glow, dashed, label, sub, labelBelow = true,
}: {
  x: number; y: number; r: number; fill: string; glow?: boolean; dashed?: boolean;
  label: string; sub?: string; labelBelow?: boolean;
}) {
  return (
    <g>
      {glow && <circle cx={x} cy={y} r={r + 16} fill={fill} opacity={0.14} />}
      {dashed && <circle cx={x} cy={y} r={r + 5} fill="none" stroke={T.faint} strokeDasharray="2 4" />}
      <circle cx={x} cy={y} r={r} fill={fill} opacity={dashed ? 0.45 : 1} />
      <text
        x={x}
        y={labelBelow ? y + r + 16 : y - r - 10}
        textAnchor="middle"
        fontSize={12}
        fill={dashed ? T.faint : T.fg}
      >
        {label}
      </text>
      {sub && (
        <text x={x} y={labelBelow ? y + r + 29 : y - r - 24} textAnchor="middle" fontSize={9.5} fill={T.dim}>
          {sub}
        </text>
      )}
    </g>
  );
}

export default function ScenarioGraph({ cfg }: { cfg: ScenarioGraphCfg }) {
  const W = 1240;
  const H = 340;
  const y = 185;
  const obj = { x: 92, y };
  const evt = { x: 352, y };
  const met = { x: 612, y };
  const dec = { x: 872, y: y - 6 };
  const alt = { x: 872, y: y + 88 };
  const per = { x: 1082, y: y - 78 };
  const docn = { x: 1092, y: y + 16 };

  const curve = (a: { x: number; y: number }, b: { x: number; y: number }, bend = 0) => {
    const mx = (a.x + b.x) / 2;
    return `M ${a.x} ${a.y} C ${mx} ${a.y + bend}, ${mx} ${b.y + bend}, ${b.x} ${b.y}`;
  };

  return (
    <div className="mt-5 overflow-hidden rounded-xl bg-[#0c0e12] p-1">
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", display: "block" }} role="img" aria-label={cfg.event}>
        <defs>
          <pattern id="sg-dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill={T.grid} />
          </pattern>
          <filter id="sg-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width={W} height={H} fill="url(#sg-dots)" />

        <text x={64} y={34} fontSize={10} letterSpacing="1.5" fill={T.faint}>
          ПУТЬ РЕШЕНИЯ · АГЕНТ ГОТОВИТ ОСНОВАНИЕ, ЧЕЛОВЕК РЕШАЕТ
        </text>

        {/* основная цепочка */}
        <path d={curve(obj, evt)} stroke={T.accent} strokeWidth={2} fill="none" strokeLinecap="round" />
        <path d={curve(obj, evt)} stroke={T.accentSoft} strokeWidth={1} strokeDasharray="4 16" fill="none" className="sg-flow" />
        <text x={(obj.x + evt.x) / 2} y={y - 14} textAnchor="middle" fontSize={9} fill={T.accentSoft}>событие</text>

        <path d={curve(evt, met)} stroke={T.accent} strokeWidth={2} fill="none" strokeLinecap="round" />
        <path d={curve(evt, met)} stroke={T.accentSoft} strokeWidth={1} strokeDasharray="4 16" fill="none" className="sg-flow" />
        <text x={(evt.x + met.x) / 2} y={y - 14} textAnchor="middle" fontSize={9} fill={T.accentSoft}>измеряет</text>

        <path d={curve(met, dec, -6)} stroke={T.accent} strokeWidth={2} fill="none" strokeLinecap="round" />
        <path d={curve(met, dec, -6)} stroke={T.accentSoft} strokeWidth={1} strokeDasharray="4 16" fill="none" className="sg-flow" />
        <text x={(met.x + dec.x) / 2} y={y - 30} textAnchor="middle" fontSize={9} fill={T.accentSoft}>основание</text>

        {/* ветвь отказа */}
        <path d={curve(dec, alt, 16)} stroke={T.edge} strokeWidth={1} strokeDasharray="3 5" fill="none" />
        <text x={(dec.x + alt.x) / 2 + 34} y={(dec.y + alt.y) / 2 + 4} fontSize={9} fill={T.faint}>
          {cfg.alt ? "если отклонить" : ""}
        </text>

        {/* решение → человек и документ */}
        <path d={curve(dec, per, -26)} stroke={T.edge} strokeWidth={1} fill="none" />
        <text x={(dec.x + per.x) / 2 + 6} y={(dec.y + per.y) / 2 - 4} fontSize={9} fill={T.dim}>принято</text>
        <path d={curve(dec, docn, 8)} stroke={T.edge} strokeWidth={1} fill="none" />
        <text x={(dec.x + docn.x) / 2} y={(dec.y + docn.y) / 2 + 14} fontSize={9} fill={T.dim}>регламент</text>

        <Node x={obj.x} y={obj.y} r={7} fill={T.obj} label={cfg.object} sub="объект" />
        <Node x={evt.x} y={evt.y} r={7} fill={T.evt} label={cfg.event} sub="событие" />
        <Node x={met.x} y={met.y} r={7} fill={T.met} label={cfg.metric} sub="показатель" />
        <Node x={dec.x} y={dec.y} r={9} fill={T.dec} glow label={cfg.decision} sub="решение" />
        {cfg.alt && <Node x={alt.x} y={alt.y} r={6} fill="#9aa0a6" dashed label={cfg.alt} sub="отклонено" />}
        <Node x={per.x} y={per.y} r={6} fill={T.per} label={cfg.person} sub="человек" labelBelow={false} />
        <Node x={docn.x} y={docn.y} r={6} fill={T.doc} label={cfg.doc} sub="документ" labelBelow={false} />

        {/* итог */}
        <g>
          <rect x={W - 250} y={H - 56} width={222} height={34} rx={17} fill="none" stroke={T.accent} strokeOpacity={0.55} />
          <text x={W - 139} y={H - 34} textAnchor="middle" fontSize={11.5} fill={T.accentSoft}>итог: {cfg.outcome}</text>
        </g>

        <text x={64} y={H - 12} fontSize={9} fill={T.faint}>
          узлы — сущности, связи — отношения; решение принимает человек, агент готовит основание
        </text>
      </svg>
      <style>{`
        .sg-flow { animation: sgdash 2.2s linear infinite; }
        @keyframes sgdash { to { stroke-dashoffset: -20; } }
      `}</style>
    </div>
  );
}

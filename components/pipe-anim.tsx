"use client";

import { useEffect, useState } from "react";

const CSS = `
@keyframes cx-dash { to { stroke-dashoffset: -40; } }
@keyframes cx-fade { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@keyframes cx-glow { 0%,100% { box-shadow: 0 0 0 0 rgba(255,90,31,.0); } 50% { box-shadow: 0 0 0 6px rgba(255,90,31,.12); } }
.cx-flow { stroke-dasharray: 3 7; animation: cx-dash 1.6s linear infinite; }
.cx-pop { animation: cx-fade .5s ease both; }
`;

const SRC = [
  { y: 40, t: "1С · ERP", s: "учёт и заявки" },
  { y: 88, t: "Почта", s: "переписка" },
  { y: 136, t: "Excel · файлы", s: "реестры" },
  { y: 184, t: "Датчики · SCADA", s: "телеметрия" },
  { y: 232, t: "Confluence", s: "регламенты" },
];
const OUT = [
  { y: 62, t: "Ответ со ссылкой", s: "за секунды" },
  { y: 136, t: "Сводка за период", s: "из одного графа" },
  { y: 210, t: "Заявка на ремонт", s: "с историей" },
];

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden border border-[var(--color-line)] bg-[var(--color-surface)]">
      <style>{CSS}</style>
      {children}
    </div>
  );
}

function Head({ title, step, n }: { title: string; step: number; n: number }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--color-line)] px-4 py-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-mute)]">{title}</span>
      <span className="flex items-center gap-1.5">
        {Array.from({ length: n }).map((_, i) => (
          <i key={i} className="h-[3px] w-5" style={{ background: i < step ? "var(--color-acid)" : "var(--color-line)" }} />
        ))}
      </span>
    </div>
  );
}

export function AutomationFlow() {
  const phases = [
    "Собираем данные из учётных систем, почты, файлов и датчиков",
    "Связываем сущности в граф: объект, документ, событие, человек",
    "Агенты отвечают, готовят сводки и заводят заявки",
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % phases.length), 3400);
    return () => clearInterval(t);
  }, []);

  return (
    <Panel>
      <Head title="автоматизация · как это работает" step={i + 1} n={3} />
      <svg viewBox="0 0 760 300" className="block w-full">
        <defs>
          <linearGradient id="cx-core" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#161617" />
            <stop offset="100%" stopColor="#0b0b0c" />
          </linearGradient>
        </defs>

        {SRC.map((s, k) => (
          <g key={s.t} className="cx-pop" style={{ animationDelay: (k * 0.08).toFixed(2) + "s" }}>
            <rect x="16" y={s.y} width="164" height="38" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
            <rect x="16" y={s.y} width="3" height="38" fill="var(--color-acid)" />
            <text x="30" y={s.y + 17} fontSize="10.5" fontWeight="600" fill="var(--color-ink)">{s.t}</text>
            <text x="30" y={s.y + 30} fontSize="9" fill="var(--color-mute)">{s.s}</text>
            <path d={`M 180 ${s.y + 19} C 240 ${s.y + 19}, 265 150, 310 150`} fill="none" stroke="var(--color-line)" strokeWidth="1" className="cx-flow" />
            <circle r="2.6" fill="var(--color-acid)">
              <animateMotion dur="2.6s" begin={(k * 0.25).toFixed(2) + "s"} repeatCount="indefinite" path={`M 180 ${s.y + 19} C 240 ${s.y + 19}, 265 150, 310 150`} />
            </circle>
          </g>
        ))}

        <g className="cx-pop" style={{ animationDelay: "0.5s" }}>
          <rect x="310" y="104" width="150" height="92" rx="4" fill="url(#cx-core)" />
          <rect x="310" y="104" width="150" height="92" rx="4" fill="none" stroke="var(--color-acid)" strokeOpacity="0.45" />
          <text x="385" y="132" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#f5f5f4">Ядро знаний</text>
          <text x="385" y="150" textAnchor="middle" fontSize="9" fill="#b9b6b0">граф · правила</text>
          <text x="385" y="164" textAnchor="middle" fontSize="9" fill="#b9b6b0">память · журнал</text>
          <circle cx="385" cy="180" r="3" fill="var(--color-acid)">
            <animate attributeName="r" values="3;5;3" dur="1.8s" repeatCount="indefinite" />
          </circle>
        </g>

        {OUT.map((o, k) => (
          <g key={o.t} className="cx-pop" style={{ animationDelay: (0.85 + k * 0.12).toFixed(2) + "s" }}>
            <path d={`M 460 150 C 510 150, 530 ${o.y + 19}, 580 ${o.y + 19}`} fill="none" stroke="var(--color-line)" strokeWidth="1" className="cx-flow" />
            <circle r="2.6" fill="var(--color-acid)">
              <animateMotion dur="2.6s" begin={(0.4 + k * 0.3).toFixed(2) + "s"} repeatCount="indefinite" path={`M 460 150 C 510 150, 530 ${o.y + 19}, 580 ${o.y + 19}`} />
            </circle>
            <rect x="580" y={o.y} width="164" height="38" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
            <text x="594" y={o.y + 17} fontSize="10.5" fontWeight="600" fill="var(--color-ink)">{o.t}</text>
            <text x="594" y={o.y + 30} fontSize="9" fill="var(--color-mute)">{o.s}</text>
          </g>
        ))}

        <text x="16" y="24" fontSize="9" fill="var(--color-mute)" fontFamily="monospace" letterSpacing="1">ИСТОЧНИКИ</text>
        <text x="580" y="24" fontSize="9" fill="var(--color-mute)" fontFamily="monospace" letterSpacing="1">РЕЗУЛЬТАТ</text>
      </svg>
      <div className="flex items-center gap-2 border-t border-[var(--color-line)] px-4 py-2">
        <i className="h-[5px] w-[5px] rounded-full bg-[var(--color-acid)]" />
        <span className="text-[12px] leading-snug text-[var(--color-ink)]/80">{phases[i]}</span>
      </div>
    </Panel>
  );
}

export function ReengFlow() {
  const steps = [
    "Снимаем фактическое поведение legacy-системы по данным",
    "Восстанавливаем сущности и правила, сверяем с историей",
    "Фиксируем расхождения и план переноса",
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % steps.length), 3400);
    return () => clearInterval(t);
  }, []);

  const found = [
    { y: 62, t: "Сущности", v: "34" },
    { y: 116, t: "Правила", v: "118" },
    { y: 170, t: "Расхождения", v: "12" },
    { y: 224, t: "План переноса", v: "готов" },
  ];

  return (
    <Panel>
      <Head title="реинжиниринг · как это работает" step={i + 1} n={3} />
      <svg viewBox="0 0 760 300" className="block w-full">
        <g className="cx-pop">
          <rect x="16" y="76" width="212" height="150" rx="3" fill="#0b0b0c" />
          <text x="30" y="100" fontSize="10.5" fontWeight="600" fill="#f5f5f4">Legacy-система</text>
          <text x="30" y="118" fontSize="9" fill="#b9b6b0">логика не описана</text>
          <text x="30" y="132" fontSize="9" fill="#b9b6b0">документация устарела</text>
          <text x="30" y="146" fontSize="9" fill="#b9b6b0">изменения рискованны</text>
          <rect x="30" y="166" width="184" height="1" fill="#f5f5f4" opacity="0.12" />
          <text x="30" y="188" fontSize="9" fill="var(--color-acid)" fontFamily="monospace">читаем данные и поведение</text>
          <rect x="30" y="196" width="184" height="2" fill="var(--color-acid)" opacity="0.35" />
          <rect x="30" y="84" width="2" height="132" fill="var(--color-acid)">
            <animate attributeName="x" values="30;212;30" dur="3.2s" repeatCount="indefinite" />
          </rect>
        </g>

        <path d="M 228 150 C 264 150, 280 150, 316 150" fill="none" stroke="var(--color-line)" strokeWidth="1" className="cx-flow" />
        <circle r="2.6" fill="var(--color-acid)">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 228 150 C 264 150, 280 150, 316 150" />
        </circle>

        <g className="cx-pop" style={{ animationDelay: "0.35s" }}>
          <rect x="316" y="108" width="140" height="84" rx="4" fill="#0b0b0c" stroke="var(--color-acid)" strokeOpacity="0.4" />
          <text x="386" y="136" textAnchor="middle" fontSize="11" fontWeight="600" fill="#f5f5f4">Карта модели</text>
          <text x="386" y="154" textAnchor="middle" fontSize="9" fill="#b9b6b0">сущности · правила</text>
          <text x="386" y="168" textAnchor="middle" fontSize="9" fill="#b9b6b0">сверка с историей</text>
        </g>

        {found.map((f, k) => (
          <g key={f.t} className="cx-pop" style={{ animationDelay: (0.6 + k * 0.14).toFixed(2) + "s" }}>
            <path d={`M 456 150 C 496 150, 510 ${f.y + 17}, 544 ${f.y + 17}`} fill="none" stroke="var(--color-line)" strokeWidth="1" className="cx-flow" />
            <rect x="544" y={f.y} width="200" height="34" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
            <rect x="544" y={f.y} width="3" height="34" fill="var(--color-acid)" />
            <text x="558" y={f.y + 15} fontSize="10" fill="var(--color-ink)">{f.t}</text>
            <text x="558" y={f.y + 28} fontSize="9" fill="var(--color-mute)">{f.t === 'План переноса' ? 'порядок и критерии приёмки' : 'восстановлено по данным'}</text>
            <text x="732" y={f.y + 21} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--color-acid-ink)" fontFamily="monospace">{f.v}</text>
          </g>
        ))}

        <text x="16" y="64" fontSize="9" fill="var(--color-mute)" fontFamily="monospace" letterSpacing="1">СЕЙЧАС</text>
        <text x="544" y="44" fontSize="9" fill="var(--color-mute)" fontFamily="monospace" letterSpacing="1">НА ВЫХОДЕ</text>
      </svg>
      <div className="flex items-center gap-2 border-t border-[var(--color-line)] px-4 py-2">
        <i className="h-[5px] w-[5px] rounded-full bg-[var(--color-acid)]" />
        <span className="text-[12px] leading-snug text-[var(--color-ink)]/80">{steps[i]}</span>
      </div>
    </Panel>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SCENARIOS } from "./scenarios-data";
import ScenarioGraph from "./scenario-graph";

const DIRECTIONS = ["Производство и ТОиР", "Документы и право", "Финансы и риск", "Инженерия", "Продажи и закупки", "Люди"];
const SECTORS = Array.from(new Set(SCENARIOS.map((s) => s.sector))).sort((a, b) =>
  a === "Кросс-отраслевой" ? 1 : b === "Кросс-отраслевой" ? -1 : a.localeCompare(b, "ru"),
);

export default function ScenariosExplorer() {
  const [sectors, setSectors] = useState<string[]>([]);
  const [dirs, setDirs] = useState<string[]>([]);
  const [open, setOpen] = useState<number | null>(null);

  // Deep link: /scenarios/?s=s10 opens the tenth scenario
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("s");
    const idx = raw ? Number(raw.replace(/^s/, "")) - 1 : NaN;
    if (Number.isInteger(idx) && idx >= 0 && idx < SCENARIOS.length) setOpen(idx);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (open === null) url.searchParams.delete("s");
    else url.searchParams.set("s", "s" + (open + 1));
    window.history.replaceState({}, "", url.toString());
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const list = useMemo(
    () =>
      SCENARIOS.map((s, i) => ({ s, i }))
        .filter(
          ({ s }) => (sectors.length === 0 || sectors.includes(s.sector)) && (dirs.length === 0 || dirs.includes(s.direction)),
        )
        .sort((a, b) => Number(!!b.s.demo) - Number(!!a.s.demo) || a.i - b.i),
    [sectors, dirs],
  );

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const active = open !== null ? SCENARIOS[open] : null;

  return (
    <div>
      <div className="mt-12 space-y-5 border-y border-[var(--color-line)] py-6">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="mr-2 font-mono text-[12px] text-[var(--color-mute)]">отрасль</span>
          {SECTORS.map((s) => {
            const on = sectors.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggle(sectors, setSectors, s)}
                aria-pressed={on}
                className={
                  "rounded-full border px-3 py-1.5 text-[13px] transition-colors " +
                  (on
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                    : "border-[var(--color-line)] text-[var(--color-ink)]/70 hover:border-[var(--color-ink)]/40")
                }
              >
                {s}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-baseline gap-2">
          <span className="mr-2 font-mono text-[12px] text-[var(--color-mute)]">функция</span>
          {DIRECTIONS.map((d) => {
            const on = dirs.includes(d);
            return (
              <button
                key={d}
                type="button"
                onClick={() => toggle(dirs, setDirs, d)}
                aria-pressed={on}
                className={
                  "rounded-full border px-3 py-1.5 text-[13px] transition-colors " +
                  (on
                    ? "border-[var(--color-acid-ink)] bg-[var(--color-acid-ink)] text-white"
                    : "border-[var(--color-line)] text-[var(--color-ink)]/70 hover:border-[var(--color-ink)]/40")
                }
              >
                {d}
              </button>
            );
          })}
          {(sectors.length > 0 || dirs.length > 0) && (
            <button
              type="button"
              onClick={() => {
                setSectors([]);
                setDirs([]);
              }}
              className="ml-1 text-[12px] underline decoration-[var(--color-line)] underline-offset-4 hover:decoration-[var(--color-ink)]"
            >
              сбросить
            </button>
          )}
          <span className="ml-auto font-mono text-[11px] text-[var(--color-mute)]">
            {list.length} из {SCENARIOS.length}
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {list.map(({ s, i }) => (
          <div
            key={s.process}
            role="button"
            tabIndex={0}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(i);
              }
            }}
            className="card flex cursor-pointer flex-col p-6 text-left transition-colors hover:border-[var(--color-ink)]/35"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-mute)]">
                {s.sector} · {s.direction}
                {s.demo && (
                  <span className="rounded-full bg-[var(--color-acid-ink)] px-2 py-0.5 font-mono text-[10px] normal-case tracking-normal text-white">
                    демо
                  </span>
                )}
              </span>
              <span className="text-[12px] font-medium text-[var(--color-acid-ink)]">{s.pct}</span>
            </div>
            <h3 className="mt-2 text-[18px] font-semibold">{s.process}</h3>
            {s.role && <p className="mt-1 text-[12px] text-[var(--color-mute)]">для роли: {s.role}</p>}
            <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[var(--color-mute)]">{s.pain}</p>
            <div className="mt-4 flex flex-wrap items-baseline gap-2">
              <span className="text-[14px] text-[var(--color-mute)]">{s.from}</span>
              <span className="text-[12px] text-[var(--color-mute)]">→</span>
              <span className="text-[24px] font-semibold leading-none text-[var(--color-acid-ink)]">{s.to}</span>
            </div>
            <div className="mt-2 text-[13px] font-medium">{s.gain}</div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-[12px] text-[var(--color-mute)] underline decoration-[var(--color-line)] underline-offset-4">
                подробно →
              </span>
              {s.demo && (
                <a
                  href={s.demo.url}
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-full border border-[var(--color-acid-ink)] px-3 py-1 text-[12px] font-medium text-[var(--color-acid-ink)] transition-colors hover:bg-[var(--color-acid-ink)] hover:text-white"
                >
                  открыть демо ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <p className="mt-10 text-[14px] text-[var(--color-mute)]">Под такие фильтры сценариев нет, снимите один из них.</p>
      )}

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/55 p-4 sm:p-8"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.process}
        >
          <div className="w-full max-w-[900px] rounded-2xl bg-[var(--color-paper)] p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[12px] text-[var(--color-mute)]">
                  {active.sector} · {active.direction}
                </span>
                <h2 className="mt-2 text-[24px] font-semibold leading-tight">{active.process}</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Закрыть"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-[18px] leading-none text-[var(--color-mute)] hover:border-[var(--color-ink)]/40"
              >
                ×
              </button>
            </div>

            <p className="mt-4 max-w-[70ch] text-[14px] leading-relaxed text-[var(--color-mute)]">{active.pain}</p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {active.role && (
                <div className="border-l border-[var(--color-line)] pl-3">
                  <div className="font-mono text-[11px] uppercase tracking-wide text-[var(--color-mute)]">кто этим живёт</div>
                  <div className="mt-1 text-[13px]">{active.role}</div>
                </div>
              )}
              {active.signal && (
                <div className="border-l border-[var(--color-line)] pl-3">
                  <div className="font-mono text-[11px] uppercase tracking-wide text-[var(--color-mute)]">признак, что пора</div>
                  <div className="mt-1 text-[13px] text-[var(--color-mute)]">{active.signal}</div>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="text-[14px] text-[var(--color-mute)]">{active.from}</span>
              <span className="text-[13px] text-[var(--color-mute)]">→</span>
              <span className="text-[32px] font-semibold leading-none text-[var(--color-acid-ink)]">{active.to}</span>
              <span className="text-[13px] font-medium text-[var(--color-mute)]">{active.pct} · {active.gain}</span>
            </div>

            {active.graph ? (
              <ScenarioGraph cfg={active.graph} />
            ) : null}

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-[12px] text-[var(--color-mute)]">что делает агент</h3>
                <p className="mt-2 text-[14px] leading-relaxed">{active.mech}</p>
                <ol className="mt-3 space-y-1.5">
                  {active.steps.map((st, k) => (
                    <li key={st} className="flex gap-3 text-[13px] leading-relaxed text-[var(--color-mute)]">
                      <span className="font-mono text-[12px] text-[var(--color-acid-ink)]">0{k + 1}</span>
                      <span>{st}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-mono text-[12px] text-[var(--color-mute)]">человек</h3>
                  <p className="mt-2 text-[14px] leading-relaxed">{active.human}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[12px] text-[var(--color-mute)]">связи</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-mute)]">{active.entities}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[12px] text-[var(--color-mute)]">мерим в пилоте</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-mute)]">{active.measure}</p>
                </div>
              </div>
            </div>

            {active.demo?.ontology && (
              <div className="mt-6 border-t border-[var(--color-line)] pt-5">
                <h3 className="font-mono text-[12px] text-[var(--color-mute)]">онтология сценария</h3>
                <p className="mt-2 max-w-[70ch] text-[13px] leading-relaxed text-[var(--color-mute)]">
                  Сущности с типами и связи между ними — то, по чему агент идёт, когда разбирает задачу.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {active.demo.ontology.entities.map((e) => (
                    <span key={e.name} className="border border-[var(--color-line)] px-2 py-1 text-[12px]">
                      {e.name} <span className="text-[var(--color-mute)]">· {e.type}</span>
                    </span>
                  ))}
                </div>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-wide text-[var(--color-mute)]">связи</h4>
                    <ul className="mt-2 space-y-1">
                      {active.demo.ontology.links.map((l) => (
                        <li key={l} className="flex gap-2 text-[13px] leading-relaxed text-[var(--color-mute)]">
                          <span className="text-[var(--color-acid-ink)]">·</span>
                          <span>{l}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-wide text-[var(--color-mute)]">путь по дереву</h4>
                    <ol className="mt-2 space-y-1">
                      {active.demo.ontology.path.map((p, k) => (
                        <li key={p} className="flex items-baseline gap-2 text-[13px] leading-relaxed">
                          <span className="font-mono text-[11px] text-[var(--color-acid-ink)]">0{k + 1}</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            )}

            {active.demo && (
              <div className="mt-6 rounded-xl border border-[var(--color-line)] p-4">
                <h3 className="font-mono text-[12px] text-[var(--color-mute)]">живое демо</h3>
                <p className="mt-2 text-[14px] leading-relaxed">{active.demo.what}</p>
                <a
                  href={active.demo.url}
                  className="mt-3 inline-flex items-center rounded-full bg-[var(--color-acid-ink)] px-4 py-2 text-[13px] font-medium text-white"
                >
                  открыть демо ↗
                </a>
                <p className="mt-2 text-[12px] text-[var(--color-mute)]">
                  Данные синтетические.
                </p>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/pilot" className="btn btn-primary">Обсудить пилот</Link>
              <button type="button" onClick={() => setOpen(null)} className="text-[13px] underline decoration-[var(--color-line)] underline-offset-4">
                вернуться к списку
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

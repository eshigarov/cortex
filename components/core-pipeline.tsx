"use client";

import { useEffect, useState } from "react";

const STEPS = [
  {
    k: "Вопрос",
    sub: "человек или система",
    detail: [
      "Формулировка на обычном языке: «почему выросли простои на дробилке».",
      "Роль пользователя задаёт, что ему можно видеть.",
      "Вопрос попадает в ядро, а не в модель напрямую.",
    ],
  },
  {
    k: "Сбор данных",
    sub: "системы и файлы",
    detail: [
      "Читаем 1С, MES, регламенты, почту и датчики — только на чтение.",
      "Записи нормализуются: типы, ключи, единицы измерения.",
      "Дубли склеиваются, спорные случаи помечаются.",
    ],
  },
  {
    k: "Граф связей",
    sub: "объект → событие → документ",
    detail: [
      "Каждый факт привязан к объекту: дробилка → простой → наряд → регламент.",
      "Ответ ищется обходом связей, а не по похожести текста.",
      "У найденного есть источник и дата.",
    ],
  },
  {
    k: "Проверка",
    sub: "правила онтологии",
    detail: [
      "Типы, обязательные поля и допустимые связи проверяются на входе.",
      "Противоречия между источниками видны, а не скрыты.",
      "Если данных не хватает, ядро скажет чего именно.",
    ],
  },
  {
    k: "Ответ и журнал",
    sub: "ссылка + запись",
    detail: [
      "Ответ собирается из фактов и сопровождается ссылками.",
      "Действия агента — только в пределах мандата.",
      "Запись в журнал: версия данных, источники, цепочка вывода.",
    ],
  },
];

export function CorePipeline() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % STEPS.length), 2600);
    return () => clearInterval(t);
  }, []);
  const s = STEPS[i];

  return (
    <div className="panel-soft p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="eyebrow">как система отвечает на вопрос</div>
        <div className="font-mono text-[11px] text-[var(--color-mute)]">шаг {i + 1} из {STEPS.length}</div>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-5">
        {STEPS.map((x, k) => {
          const active = k === i;
          return (
            <button
              key={x.k}
              type="button"
              onClick={() => setI(k)}
              className={
                "relative rounded-[14px] border p-3 text-left transition-all duration-300 " +
                (active
                  ? "border-[var(--color-ink)] bg-[var(--color-surface)] shadow-[0_10px_30px_-18px_rgba(11,11,12,.45)]"
                  : "border-[var(--color-line)] bg-white/50 hover:bg-white/80")
              }
            >
              <div className="flex items-center gap-2">
                <span
                  className={
                    "grid h-5 w-5 place-items-center rounded-full font-mono text-[10px] " +
                    (active ? "bg-[var(--color-acid)] text-[var(--color-ink)]" : "bg-[var(--color-line)] text-[var(--color-mute)]")
                  }
                >
                  {k + 1}
                </span>
                <span className="text-[13px] font-semibold leading-tight">{x.k}</span>
              </div>
              <div className="mt-1.5 text-[11px] leading-snug text-[var(--color-mute)]">{x.sub}</div>
              {active && <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-[var(--color-acid)]" />}
            </button>
          );
        })}
      </div>

      <div className="mt-3 grid gap-3 rounded-[14px] border border-[var(--color-line)] bg-[var(--color-surface)] p-4 md:grid-cols-[0.28fr_0.72fr]">
        <div>
          <div className="text-[15px] font-semibold">{s.k}</div>
          <div className="mt-1 text-[11px] text-[var(--color-mute)]">{s.sub}</div>
        </div>
        <ul className="grid gap-1.5 text-[12px] leading-relaxed text-[var(--color-ink)]/80 md:grid-cols-3">
          {s.detail.map((d) => (
            <li key={d} className="flex gap-2">
              <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-acid)]" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-wide text-[var(--color-mute)]">
        <span>источники → онтология → граф → проверка → ответ</span>
        <span className="text-[var(--color-acid-ink)]">журнал пишется на каждом шаге</span>
      </div>
    </div>
  );
}

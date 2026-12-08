const facts = [
  {
    k: "Наработка узла",
    v: "1 820 ч",
    src: "АСУ ТП",
    at: "07.12, 09:15",
    conf: "высокая",
  },
  {
    k: "Отказы за год",
    v: "2",
    src: "журнал ТО",
    at: "28.11",
    conf: "высокая",
  },
  {
    k: "ЗИП на складе",
    v: "0 комплектов",
    src: "WMS",
    at: "06.12, 18:40",
    conf: "средняя",
  },
];

const options = [
  { t: "Аварийный ремонт", e: "6 ч простоя, 180 тыс ₽", sel: false },
  { t: "Заменить узел", e: "3 дня, +18% к цене, простоя нет", sel: true },
  { t: "Резервная линия", e: "−30% мощности на неделю", sel: false },
];

export function DecisionCard() {
  return (
    <div className="grid gap-px border border-[var(--color-line)] bg-[var(--color-line)] lg:grid-cols-[1.25fr_0.75fr]">
      <div className="bg-[var(--color-surface)] p-6 md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-mute)]">
            Решение · линия розлива Л-3
          </div>
          <div className="font-mono text-[11px] text-[var(--color-acid-ink)]">уверенность 89%</div>
        </div>

        <h3 className="mt-3 text-[20px] font-semibold leading-snug">
          Третья остановка за неделю: чинить или менять узел
        </h3>
        <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-[var(--color-ink)]/70">
          Каждый аварийный ремонт выходит дороже планового, а простой стоит денег. Решение нужно сегодня.
        </p>

        <div className="mt-6 space-y-2.5">
          {facts.map((f) => (
            <div key={f.k} className="border-t border-[var(--color-line)] pt-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-[13px] font-medium">{f.k}</span>
                <span className="text-[14px]">{f.v}</span>
              </div>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--color-mute)]">
                <span>{f.src}</span>
                <span>· {f.at}</span>
                <span>· {f.conf}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-mute)]">
            Варианты и цена
          </div>
          <div className="mt-2.5 space-y-1.5">
            {options.map((o) => (
              <div
                key={o.t}
                className={
                  "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border px-3 py-2 text-[13px] " +
                  (o.sel
                    ? "border-[var(--color-ink)] bg-[var(--color-acid)]/12"
                    : "border-[var(--color-line)]")
                }
              >
                <span className="font-medium">{o.t}</span>
                <span className="text-[var(--color-mute)]">{o.e}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[var(--color-paper)] p-6 md:p-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-mute)]">
          Что фиксируется
        </div>
        <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[var(--color-ink)]/80">
          <li>· автор решения и роль</li>
          <li>· модель и версия данных</li>
          <li>· источники каждого факта</li>
          <li>· отвергнутые варианты</li>
          <li>· дата проверки результата</li>
        </ul>

        <div className="mt-6 border-t border-[var(--color-line)] pt-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-mute)]">
            Дальше
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-ink)]/80">
            Поручение главному механику до 09.12: проверить резерв и подтвердить замену узла.
          </p>
        </div>

        <div className="mt-6 text-[12px] leading-relaxed text-[var(--color-mute)]">
          Карточка — пример модели. В пилоте собирается на ваших объектах, правилах и правах.
        </div>
      </div>
    </div>
  );
}

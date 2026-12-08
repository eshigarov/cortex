import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Внедрение Cortex: прототип, пилот, масштабирование",
  description:
    "Проекты разные по сложности. Идём поступательно: прототип, пилот, масштабирование по доменам и функциям.",
};

const need = [
  "Десять вопросов, на которые сейчас отвечают вручную или долго ищут ответ.",
  "Корпус документов: регламенты, проектная документация, переписка, справочники.",
  "Один человек с вашей стороны, который знает, как у вас все устроено.",
  "Режим развёртывания: ваш контур или изолированная среда на время пилота.",
];

const timeline = [
  { d: "День 1–2", t: "Согласуем вопросы, доступ и режим развёртывания" },
  { d: "День 3–7", t: "Собираем онтологию и граф на вашем корпусе" },
  { d: "День 8–12", t: "Прогоняем ваши вопросы, правим типы и связи" },
  { d: "День 13–14", t: "Замер, журнал, письменный итог и разбор" },
];

export default function PilotPage() {
  return (
    <>
      <section className="border-b border-[var(--color-line)]">
        <div className="wrap grid gap-10 pb-12 pt-12 md:grid-cols-[1.05fr_0.95fr] md:pb-20 md:pt-20">
          <div>
            <h1 className="display mt-5 max-w-[17ch]">С чего начинается внедрение</h1>
            <p className="mt-8 max-w-[54ch] text-[16px] leading-relaxed text-[var(--color-ink)]/70">
              Проекты бывают разные: где-то достаточно одного процесса, где-то нужен граф на несколько
              доменов и функций. Поэтому идём поступательно и на каждом шаге фиксируем результат.
            </p>
            <p className="mt-4 max-w-[54ch] text-[14px] leading-relaxed text-[var(--color-mute)]">
              Пилот — двухнедельный шаг этой лестницы: загружаем корпус, собираем граф, отвечаем
              на десять ваших вопросов. В конце — замеры, журнал решений и письменный итог.
            </p>

            <div className="mt-8 grid gap-px border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-3">
              {[
                ["01", "Прототип", "1–2 недели · один процесс"],
                ["02", "Пилот", "2 недели · десять вопросов"],
                ["03", "Масштабирование", "по доменам и функциям"],
              ].map(([n, t, d]) => (
                <div key={n} className="bg-[var(--color-surface)] p-4">
                  <div className="font-mono text-[11px] text-[var(--color-mute)]">{n}</div>
                  <div className="mt-1.5 text-[14px] font-semibold">{t}</div>
                  <div className="mt-0.5 text-[12px] text-[var(--color-mute)]">{d}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-5 border-t border-[var(--color-line)] pt-6 text-[14px]">
              <div>
                <div className="eyebrow mb-1">почта</div>
                <a
                  className="underline decoration-[var(--color-acid)] decoration-2 underline-offset-4"
                  href="mailto:hello@cortex.ai"
                >
                  hello@cortex.ai
                </a>
              </div>
              <div>
                <div className="eyebrow mb-1">что прислать в первом письме</div>
                <p className="max-w-[46ch] text-[var(--color-mute)]">
                  Отрасль, объём документов, где они лежат, и один вопрос, на который сейчас
                  долго ищете ответ.
                </p>
              </div>
              <div>
                <div className="eyebrow mb-1">что обсудим на первом звонке</div>
                <p className="max-w-[46ch] text-[var(--color-mute)]">
                  Подходит ли пилот, что нужно от ИТ и ИБ, в каком контуре работаем.
                </p>
              </div>
            </div>
          </div>

          <form className="border border-[var(--color-line)] bg-white/40 p-7 md:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <input
                  className="mt-2 w-full border-b border-[var(--color-line)] bg-transparent py-2 text-[15px] outline-none focus:border-[var(--color-ink)]"
                  placeholder="Как к вам обращаться"
                />
              </label>
              <label className="block">
                <input
                  className="mt-2 w-full border-b border-[var(--color-line)] bg-transparent py-2 text-[15px] outline-none focus:border-[var(--color-ink)]"
                  placeholder="Название"
                />
              </label>
              <label className="block">
                <input
                  type="email"
                  className="mt-2 w-full border-b border-[var(--color-line)] bg-transparent py-2 text-[15px] outline-none focus:border-[var(--color-ink)]"
                  placeholder="name@company.ru"
                />
              </label>
              <label className="block">
                <input
                  className="mt-2 w-full border-b border-[var(--color-line)] bg-transparent py-2 text-[15px] outline-none focus:border-[var(--color-ink)]"
                  placeholder="ГМК, энергетика, логистика"
                />
              </label>
            </div>

            <label className="mt-6 block">
              <textarea
                rows={4}
                className="mt-2 w-full resize-none border-b border-[var(--color-line)] bg-transparent py-2 text-[15px] outline-none focus:border-[var(--color-ink)]"
                placeholder="Что сейчас ищете долго или не можете найти вовсе"
              />
            </label>

            <button type="button" className="btn btn-primary mt-7 w-full justify-center">
              Отправить запрос <span aria-hidden>→</span>
            </button>
            <p className="mt-3 text-[13px] leading-relaxed text-[var(--color-mute)]">
              Или напишите на{" "}
              <a href="mailto:hello@cortex.ai" className="underline">hello@cortex.ai</a>.
            </p>
          </form>
        </div>
      </section>

      <section className="border-y border-[var(--color-line)] bg-white/40">
        <div className="wrap grid gap-10 py-12 md:grid-cols-2 md:py-14">
          <div>
            <h2 className="h2 mt-4">Что нужно с вашей стороны</h2>
            <ul className="mt-8 space-y-4">
              {need.map((n) => (
                <li key={n} className="flex gap-3 border-t border-[var(--color-line)] pt-4 text-[14px] leading-relaxed text-[var(--color-ink)]/80">
                  <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-acid)]" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h2 mt-4">Как идёт работа</h2>
            <div className="mt-8 space-y-4">
              {timeline.map((s) => (
                <div key={s.d} className="grid gap-2 border-t border-[var(--color-line)] pt-4 md:grid-cols-[0.3fr_0.7fr]">
                  <div className="font-mono text-[13px] text-[var(--color-mute)]">{s.d}</div>
                  <div className="text-[14px] leading-relaxed text-[var(--color-ink)]/85">{s.t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <div className="border border-[var(--color-line)] p-7 md:p-9">
          <div className="eyebrow">безопасность и данные</div>
          <h2 className="h3 mt-4 max-w-[26ch]">Данные остаются у вас</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Источники", "Файлы, таблицы, почта и системы заказчика. Доступ только на чтение."],
              ["Ядро", "Онтология и граф в вашем контуре. Локальная модель, без внешних вызовов."],
              ["Доступ", "Роли и мандаты на задачу. Права не расширяются по ходу работы."],
              ["Журнал", "Вопрос, источники, цепочка вывода и действия. Всё воспроизводимо."],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-[var(--color-line)] pt-4">
                <div className="text-[14px] font-semibold">{t}</div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-mute)]">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[70ch] text-[13px] leading-relaxed text-[var(--color-mute)]">
            Ядро не заменяет СЗИ, DLP или SIEM и не даёт юридической силы: ответ — основание для решения, подпись и ответственность остаются за человеком.
            Если прав на источник нет, ядро скажет, чего не хватает, вместо догадки.
          </p>
        </div>
      </section>

    </>
  );
}

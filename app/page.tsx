import Link from "next/link";
import AnswerPath from "@/components/answer-path";
import { DecisionCard } from "@/components/decision-card";
import { SCENARIOS } from "@/components/scenarios-data";



export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero-glow relative overflow-hidden bg-[var(--color-hero)] text-[var(--color-hero-fg)]">
        <div className="wrap relative pb-12 pt-12 md:pb-28 md:pt-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-hero-fg)]/60">
            Слой контекста и ИИ-агентов над корпоративным ПО
          </div>

          <h1 className="display mt-5 max-w-[26ch]">
            Мозг компании: автоматизированные решения, которые можно проверить
          </h1>

          <p className="mt-8 max-w-[54ch] text-[16px] leading-relaxed text-[var(--color-hero-fg)]/70">
            Cortex не заменяет учётные системы. Он добавляет над ними три слоя — знания, память
            и действие, — чтобы агент отвечал по вашим данным и мог объяснить каждый вывод.
          </p>

          <div className="mt-9 grid max-w-[62rem] gap-px border border-[var(--color-hero-fg)]/15 bg-[var(--color-hero-fg)]/15 sm:grid-cols-3">
            {[
              ["Знания", "онтология домена и граф: что бывает, как связано, что допустимо"],
              ["Память", "что уже решили, на каком основании и что проверить"],
              ["Действие", "контур исполнения и журнал: права, шаги и след решения"],
            ].map(([t, d]) => (
              <div key={t} className="bg-[var(--color-hero)] p-4">
                <div className="text-[14px] font-semibold">{t}</div>
                <div className="mt-1 text-[13px] leading-relaxed text-[var(--color-hero-fg)]/60">{d}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/pilot" className="btn btn-acid">
              Обсудить пилот <span aria-hidden>→</span>
            </Link>
            <Link
              href="/core"
              className="btn border border-[var(--color-hero-fg)]/25 text-[var(--color-hero-fg)] hover:bg-[var(--color-hero-fg)]/10"
            >
              Как устроено
            </Link>
          </div>

        </div>
      </section>

      {/* ПУТЬ ОТВЕТА */}
      <section id="answer-path" className="py-12">
        <div className="wrap">
          <h2 className="h2 mt-4 max-w-[26ch]">Путь ответа: от вопроса до решения</h2>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-[var(--color-mute)]">
            Ответ собирается по связям, а не по похожести текста: объект, событие, показатель,
            решение, автор и основание. Каждый шаг можно проверить.
          </p>
        </div>
        <AnswerPath />
      </section>

      {/* ОНТОЛОГИЯ РЕШЕНИЙ */}
      <section className="border-y border-[var(--color-line)] bg-white/40">
        <div className="wrap py-12">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div>
              <h2 className="h2 mt-4 max-w-[24ch]">Онтология решений, а не свалка документов</h2>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[var(--color-mute)]">
                В учётной системе единица — документ или строка. У нас единица — решение: объект,
                правило, допустимое действие, права и след. Поэтому агент не пересказывает источники,
                а собирает из них ход: что проверил, что отбросил, что предлагает и чем отвечает.
              </p>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[var(--color-mute)]">
                У каждого факта в карточке виден источник, дата и уверенность. Это и есть провенанс:
                ответ можно проверить, не веря модели на слово.
              </p>
              <Link href="/core" className="btn btn-ghost mt-8 border border-[var(--color-line)]">
                Как устроено ядро →
              </Link>
            </div>
            <DecisionCard />
          </div>
        </div>
      </section>

      {/* РЕЗУЛЬТАТЫ */}
      <section className="border-t border-[var(--color-line)] bg-white/40 py-12">
        <div className="wrap">
          <h2 className="h2 mt-4 max-w-[24ch]">Что меняется в работе</h2>
          <p className="mt-6 max-w-[66ch] text-[16px] leading-relaxed text-[var(--color-mute)]">
            Независимо от отрасли и домена — что было до и что станет после.
          </p>
        </div>

        <div className="marquee mt-12 px-4 sm:px-0">
          <div className="marquee-track">
            {[...SCENARIOS, ...SCENARIOS].map((s, i) => (
              <article key={s.process + i} className="card flex w-[min(380px,calc(100vw-32px))] shrink-0 flex-col p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-mute)]">{s.sector}</span>
                  <span className="text-[12px] font-medium text-[var(--color-acid-ink)]">{s.pct}</span>
                </div>
                <h3 className="mt-2 text-[16px] font-semibold">{s.process}</h3>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[var(--color-mute)]">{s.pain}</p>
                <div className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span className="text-[13px] text-[var(--color-mute)]">{s.from}</span>
                  <span className="text-[12px] text-[var(--color-mute)]">→</span>
                  <span className="text-[24px] font-semibold leading-none text-[var(--color-acid-ink)]">{s.to}</span>
                </div>
                <div className="mt-2 text-[13px] font-medium">{s.gain}</div>
                <div className="mt-auto pt-4 text-[12px] leading-relaxed text-[var(--color-mute)]">
                  <span className="font-mono uppercase tracking-[0.1em]">связи</span> · {s.entities}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="wrap mt-10">
          <p className="max-w-[70ch] text-[12px] leading-relaxed text-[var(--color-mute)]">
            Эффект, проектный ориентир, а не результат завершённого внедрения: в пилоте фиксируем исходные значения и итог. Ниже на Главной, только бриф, подробности по каждому домену на отдельной странице.
          </p>
          <Link href="/scenarios" className="mt-4 inline-block text-[14px] underline decoration-[var(--color-line)] underline-offset-4 hover:decoration-[var(--color-ink)]">
            Подробно по сценариям →
          </Link>
        </div>
      </section>

      {/* ФИНАЛ */}
      <section className="wrap py-12">
        <div className="flex flex-wrap items-center justify-between gap-8 border border-[var(--color-ink)] p-8 md:p-10">
          <div>
            <h2 className="h2">Показать на ваших данных</h2>
            <p className="mt-3 max-w-[52ch] text-[14px] text-[var(--color-mute)]">
              Опишите вашу ситуацию и желаемый уровень автоматизации — покажем прототип, обсудим пилот.
            </p>
          </div>
          <Link href="/pilot" className="btn btn-primary">
            Обсудить пилот →
          </Link>
        </div>
      </section>
    </>
  );
}

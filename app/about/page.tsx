import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Компания Cortex: опыт в промышленности и бизнесе",
  description:
    "Практика в промышленности, закупках, логистике и финансах. Команда аналитиков, консультантов и разработчиков, которая ведёт проект от данных до работающего контура.",
};

const experience = [
  ["Производство и ТОиР", "простои, регламенты, ремонты, ЗИП, диспетчеризация"],
  ["Закупки и снабжение", "заявки, КП, договоры, поставки, категории"],
  ["Логистика и склад", "остатки, отгрузки, слоты, перевозчики"],
  ["Финансы и управление", "маржа, кассовый разрыв, дебиторка, план-факт"],
];

const team = [
  {
    t: "Аналитики",
    d: "Разбирают данные и процессы: что где лежит, как считается на самом деле, где расходятся отчёт и реальность. Собирают онтологию домена.",
  },
  {
    t: "Консультанты",
    d: "Работают с владельцами процессов. Формулируют правила, ограничения и критерии результата — то, по чему потом принимается решение.",
  },
  {
    t: "Разработчики",
    d: "Ядро, граф, интеграции, агенты и развёртывание в контуре заказчика. Отвечают за то, чтобы модель работала на ваших данных, а не в демо.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[var(--color-line)]">
        <div className="wrap pb-12 pt-12 md:pb-16 md:pt-20">
          <h1 className="display mt-5 max-w-[17ch]">Мы делаем решения проверяемыми</h1>
          <p className="mt-8 max-w-[60ch] text-[16px] leading-relaxed text-[var(--color-ink)]/70">
            Cortex вырос из практики: данные промышленных предприятий, разбор legacy-систем, проверка
            гипотез на живых корпусах. Мы не верим в ИИ, который «всё умеет». Мы строим мозг компании —
            систему, которая помнит, связывает и отчитывается.
          </p>
        </div>
      </section>

      <section className="wrap py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-[0.38fr_0.62fr]">
          <div>
            <div className="eyebrow">опыт</div>
            <h2 className="h2 mt-3 max-w-[18ch]">Бизнес и промышленность, а не только технологии</h2>
          </div>
          <div>
            <p className="max-w-[62ch] text-[16px] leading-relaxed text-[var(--color-ink)]/80">
              Мы работали по обе стороны стола: на предприятиях и в дистрибуции, в закупках и логистике,
              во внедрениях и в разборе того, что осталось после них. Знаем, как выглядит процесс, когда
              учётная система формально есть, а решения всё равно принимаются в почте и в голове
              у главного инженера.
            </p>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-[var(--color-mute)]">
              Поэтому начинаем не с модели, а с вопроса: где теряются часы и деньги и что должно
              измениться, чтобы это перестало повторяться.
            </p>

            <div className="mt-8 grid gap-px border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2">
              {experience.map(([t, d]) => (
                <div key={t} className="bg-[var(--color-surface)] p-4">
                  <div className="text-[14px] font-semibold">{t}</div>
                  <div className="mt-1 text-[13px] leading-relaxed text-[var(--color-mute)]">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-line)] bg-white/40">
        <div className="wrap py-12 md:py-14">
          <div className="grid gap-10 md:grid-cols-[0.38fr_0.62fr]">
            <div>
              <div className="eyebrow">команда</div>
              <h2 className="h2 mt-3 max-w-[16ch]">Аналитики, консультанты, разработчики</h2>
            </div>
            <div>
              <p className="max-w-[60ch] text-[16px] leading-relaxed text-[var(--color-ink)]/80">
                Не «отдел внедрения» и не подрядчик, который уходит после акта. Одна команда ведёт
                проект от первого разговора о данных до работающего контура.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {team.map((m) => (
                  <div key={m.t} className="border-t border-[var(--color-line)] pt-4">
                    <div className="text-[15px] font-semibold">{m.t}</div>
                    <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-mute)]">{m.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-[var(--color-ink)] p-8">
          <div>
            <h2 className="h3">Познакомиться ближе</h2>
            <p className="mt-2 text-[14px] text-[var(--color-mute)]">Покажем ядро на вашем примере, без слайдов.</p>
          </div>
          <Link href="/pilot" className="btn btn-primary">Связаться</Link>
        </div>
      </section>
    </>
  );
}

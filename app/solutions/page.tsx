import Link from "next/link";
import { AutomationFlow, ReengFlow } from "@/components/pipe-anim";

type Service = {
  n: string;
  slug: string;
  title: string;
  lead: string;
  problem: string;
  what: string;
  result: string;
  steps: { t: string; d: string; a: string }[];
  input: string[];
  output: string[];
  roles: string[];
};

const services: Service[] = [
  {
    n: "01",
    slug: "automation",
    title: "Автоматизация",
    lead: "Знания и решения переходят в систему",
    problem:
      "Данные есть, но решения принимаются вручную: сводки собирают люди, ответы ищут по папкам и почте, заявка живёт отдельно от истории отказов.",
    what:
      "Собираем ядро на ваших данных, подключаем источники, связываем сущности в граф и выводим агентов в рабочие задачи: ответ, сводка, заявка, проверка.",
    result:
      "Ответ со ссылкой на документ за секунды. Сводка и заявка не расходятся, потому что считаются из одного графа.",
    steps: [
      { t: "Инвентаризация источников", d: "Смотрим, где живут данные: учётные системы, почта, файлы, датчики, вики. Фиксируем владельцев и частоту обновления.", a: "карта источников" },
      { t: "Схема сущностей", d: "Договариваемся, что такое объект, документ, событие, человек и как они связаны. Это и есть онтология домена.", a: "онтология и словарь" },
      { t: "Загрузка и связывание", d: "Подключаем источники, чистим, сопоставляем записи, собираем граф. Ошибки сопоставления видим сразу.", a: "работающий граф" },
      { t: "Агенты в задачах", d: "Три-пять сценариев: ответ со ссылкой, сводка за период, заявка, проверка контрагента, разбор отклонения.", a: "агенты и регламент" },
    ],
    input: ["выгрузки из 1С/ERP", "почта и файлы", "данные датчиков", "справочники и регламенты"],
    output: ["граф знаний в вашем контуре", "3–5 рабочих агентов", "регламент обновления", "замер эффекта на пилоте"],
    roles: ["владелец процесса", "ИТ и интеграция", "эксперт предметной области", "наш инженер"],
  },
  {
    n: "02",
    slug: "reengineering",
    title: "Реинжиниринг ПО",
    lead: "Старая legacy-система — тот же функционал на новом стеке",
    problem:
      "Процесс держится на legacy-системе. Логика нигде не описана, документация устарела, а человек, который её понимал, ушёл. Любое изменение — риск.",
    what:
      "Восстанавливаем фактическую модель системы по данным и поведению: сущности, правила, состояния, расхождения с документацией. Дальше — либо готовим замену, либо собираем новую систему на новом стеке и переносим функционал по частям.",
    result:
      "Модель, список расхождений и план переноса. Можем остаться на уровне артефактов, а можем собрать новую систему и перетаскивать функционал постепенно — не ломая текущий процесс.",
    steps: [
      { t: "Снятие поведения", d: "Читаем данные и журналы, смотрим, как система реально считает и что пишет в справочники.", a: "профиль поведения" },
      { t: "Восстановление сущностей", d: "Собираем таблицы, связи и жизненные циклы записей — что чем является на самом деле.", a: "модель данных" },
      { t: "Извлечение правил", d: "Формулируем бизнес-правила и проверяем их на истории: где сработало, где нет.", a: "реестр правил" },
      { t: "Сверка и расхождения", d: "Сравниваем модель с документацией и ожиданиями владельца процесса.", a: "список расхождений" },
      { t: "План переноса", d: "Порядок миграции по частям: что переносим первым, что оставляем, где проверяем.", a: "план и критерии приёмки" },
      { t: "Сборка на новом стеке", d: "По желанию — новая система на современном стеке, функционал переезжает модулями.", a: "работающая замена" },
    ],
    input: ["доступ к данным и журналам", "документация (если есть)", "интервью с владельцем", "исторические выгрузки"],
    output: ["модель сущностей и правил", "отчёт о расхождениях", "план переноса", "критерии приёмки"],
    roles: ["владелец системы", "архитектор", "наш аналитик данных", "подрядчик замены"],
  },
  {
    n: "03",
    slug: "efficiency",
    title: "Аудит эффективности",
    lead: "Сначала считаем потери, потом автоматизируем",
    problem:
      "Непонятно, где теряется время и деньги. Автоматизировать всё подряд дорого и бессмысленно.",
    what:
      "Разбираем процессы по шагам, считаем потери в часах и деньгах, расставляем приоритеты и превращаем выводы в техническое задание.",
    result:
      "Понятно, что автоматизировать первым и сколько это даст. Результат сразу становится ТЗ на внедрение.",
    steps: [
      { t: "Карта процесса", d: "Как есть: шаги, участники, системы, ручные операции и ожидания.", a: "карта процесса" },
      { t: "Замер потерь", d: "Время на шаг, частота ошибок, простои, переделки. В часах и деньгах.", a: "расчёт потерь" },
      { t: "Приоритизация", d: "Что даёт эффект быстро, что требует данных, что лучше не трогать.", a: "список приоритетов" },
      { t: "ТЗ на автоматизацию", d: "Сценарии, данные, критерии успеха — в виде, по которому можно строить.", a: "техзадание" },
    ],
    input: ["описание процесса", "данные о длительности", "жалобы и инциденты", "цели по срокам"],
    output: ["карта потерь", "приоритеты", "ТЗ на автоматизацию", "оценка эффекта"],
    roles: ["владелец процесса", "экономист", "наш аналитик", "ИТ"],
  },
];

function ServiceBlock({ s, anim }: { s: Service; anim?: "automation" | "reeng" }) {
  return (
    <article id={`s-${s.slug}`} className="scroll-mt-24 border border-[var(--color-line)]">
      <div className="grid gap-8 p-8 md:p-10 lg:grid-cols-[0.44fr_0.56fr]">
        <div>
          <div className="font-mono text-[13px] text-[var(--color-mute)]">{s.n}</div>
          <h2 className="h3 mt-4">{s.title}</h2>
          <p className="mt-2 text-[15px] font-medium text-[var(--color-ink)]/75">{s.lead}</p>
          <p className="mt-6 max-w-[42ch] text-[14px] leading-relaxed text-[var(--color-mute)]">{s.problem}</p>
          <Link href="/pilot" className="btn btn-ghost mt-5 inline-flex">Обсудить →</Link>
        </div>
        <div className="border-t border-[var(--color-line)] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {anim === "automation" && <AutomationFlow />}
          {anim === "reeng" && <ReengFlow />}
          {!anim && (
            <div className="grid gap-5 sm:grid-cols-3">
              {[["проблема", s.problem], ["что делаем", s.what], ["результат", s.result]].map(([k, v]) => (
                <div key={k}>
                  <div className="eyebrow mb-2">{k}</div>
                  <p className="text-[13px] leading-relaxed text-[var(--color-ink)]/80">{v}</p>
                </div>
              ))}
            </div>
          )}
          {anim && <p className="mt-3 text-[13px] leading-relaxed text-[var(--color-mute)]">{s.what}</p>}
        </div>
      </div>

      <div className="grid gap-8 border-t border-[var(--color-line)] p-8 md:p-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="eyebrow">как идёт работа</div>
          <ol className="mt-4 space-y-3">
            {s.steps.map((st, i) => (
              <li key={st.t} className="grid grid-cols-[22px_1fr] gap-3">
                <span className="font-mono text-[11px] text-[var(--color-mute)]">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="text-[14px] font-medium">{st.t}</div>
                  <div className="mt-0.5 text-[13px] leading-relaxed text-[var(--color-mute)]">{st.d}</div>
                  <div className="mt-1 font-mono text-[11px] text-[var(--color-mute)]">артефакт: {st.a}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <div className="eyebrow">на входе</div>
            <ul className="mt-2 space-y-1 text-[13px] text-[var(--color-ink)]/80">
              {s.input.map((x) => <li key={x}>· {x}</li>)}
            </ul>
          </div>
          <div>
            <div className="eyebrow">на выходе</div>
            <ul className="mt-2 space-y-1 text-[13px] text-[var(--color-ink)]/80">
              {s.output.map((x) => <li key={x}>· {x}</li>)}
            </ul>
          </div>
          <div>
            <div className="eyebrow">кто участвует</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {s.roles.map((r) => (
                <span key={r} className="border border-[var(--color-line)] px-2 py-0.5 text-[11px] text-[var(--color-mute)]">{r}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <section className="border-b border-[var(--color-line)]">
        <div className="wrap pb-16 pt-24 md:pb-20 md:pt-16">
          <h1 className="display mt-5 max-w-[22ch]">Автоматизация, реинжиниринг и аудит потерь</h1>
          <p className="mt-8 max-w-[62ch] text-[16px] leading-relaxed text-[var(--color-ink)]/75">
            <strong className="font-semibold">Автоматизация</strong> —
            когда ручную работу с данными (поиск ответов, сводки, заявки) пора переводить на агентов и ядро Cortex.{" "}
            <strong className="font-semibold">Реинжиниринг</strong> — когда старая система мешает меняться и нужно восстановить её логику,
            прежде чем что-то заменять. <strong className="font-semibold">Аудит потерь</strong> — когда непонятно, где теряются часы и деньги,
            и нужно решить, что автоматизировать первым.
          </p>

          <div className="mt-10 grid gap-px border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-3">
            {[
              ["01", "Автоматизация", "ручная работа → агенты", "#s-automation"],
              ["02", "Реинжиниринг ПО", "чёрный ящик → модель", "#s-reengineering"],
              ["03", "Аудит эффективности", "неясно → приоритеты", "#s-efficiency"],
            ].map(([n, t, d, href]) => (
              <a key={n} href={href} className="group bg-[var(--color-surface)] p-5 transition-colors hover:bg-[var(--color-paper)]">
                <div className="font-mono text-[11px] text-[var(--color-mute)]">{n}</div>
                <div className="mt-2 text-[15px] font-semibold group-hover:text-[var(--color-acid-ink)]">{t}</div>
                <div className="mt-1 text-[13px] text-[var(--color-mute)]">{d}</div>
              </a>
            ))}
          </div>

          <p className="mt-5 font-mono text-[12px] text-[var(--color-mute)]">
            Начать можно с любой услуги. Чаще всего — с аудита или пилота на одном процессе.
          </p>
        </div>
      </section>

      <section className="wrap space-y-8 py-16">
        {services.map((s, i) => (
          <ServiceBlock key={s.n} s={s} anim={i === 0 ? "automation" : i === 1 ? "reeng" : undefined} />
        ))}
      </section>

    </>
  );
}

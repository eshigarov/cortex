import Link from "next/link";
import { CorePipeline } from "@/components/core-pipeline";

const components = [
  {
    n: "01",
    name: "Онтология",
    tech: "RDF/OWL-совместимая модель, SHACL-валидация",
    text: "Формальное описание домена: типы сущностей, обязательные атрибуты, допустимые связи и правила проверки. Задаётся один раз и переиспользуется всеми агентами и сценариями.",
    gives: "единый язык данных вместо папок и таблиц",
  },
  {
    n: "02",
    name: "Граф знаний",
    tech: "экземпляры онтологии, версионирование, провенанс",
    text: "Конкретные объекты компании и связи между ними: оборудование, события, документы, люди. У каждого факта — источник и дата. Ответ строится обходом графа, а не поиском похожих слов.",
    gives: "у каждого вывода есть путь по связям",
  },
  {
    n: "03",
    name: "Память",
    tech: "рабочая, эпизодическая, семантическая",
    text: "Рабочая память держит текущую задачу и ограничения, эпизодическая — что агент делал и с каким результатом, семантическая — устойчивые факты домена. Память привязана к сущностям, а не к диалогу.",
    gives: "агент продолжает работу, а не начинает заново",
  },
  {
    n: "04",
    name: "Контур исполнения",
    tech: "инструменты, мандаты, лимиты, аудит",
    text: "Агент действует только через выданные инструменты и в пределах мандата: что читать, что менять, какие лимиты и когда остановиться. Права выдаются на задачу и не расширяются по ходу.",
    gives: "действие в рамках прав и с откатом",
  },
  {
    n: "05",
    name: "Журнал решений",
    tech: "трассировка: вопрос → источники → цепочка → действие",
    text: "Каждый эпизод фиксируется целиком: версия онтологии и данных, использованные источники, шаги вывода, вызванные инструменты. Решение можно воспроизвести и объяснить проверяющему.",
    gives: "решение можно объяснить и повторить",
  },
];

const entities = [
  { type: "Оборудование", key: "asset_id", ex: "дробилка, пресс, экстрактор" },
  { type: "Событие", key: "event_id", ex: "отказ, простой, ремонт" },
  { type: "Показатель", key: "metric_id", ex: "наработка, MTBF, готовность" },
  { type: "Документ", key: "doc_id", ex: "регламент, паспорт, ТЗ" },
  { type: "Человек", key: "person_id", ex: "инженер, мастер, диспетчер" },
  { type: "Организация", key: "org_id", ex: "заказчик, подрядчик, холдинг" },
  { type: "Проект", key: "project_id", ex: "пилот, модернизация" },
  { type: "Решение", key: "decision_id", ex: "замена, остановка, допуск" },
];

const interfaces = [
  ["REST / gRPC", "синхронные вызовы агентов и сервисов"],
  ["MCP", "подключение инструментов и источников к агентам"],
  ["SQL", "чтение витрин и выгрузок без изменения схемы"],
  ["SPARQL / Cypher", "запросы по графу: связи, пути, агрегаты"],
  ["Webhooks", "события изменений и уведомления в ваши системы"],
  ["SSE / стриминг", "потоковая выдача ответа и шагов агента"],
];

const deploy = [
  ["Контур", "on-prem, приватное облако или изолированный сегмент; внешних вызовов нет"],
  ["Хранилище", "PostgreSQL + pgvector для сущностей и векторов; Neo4j опционально"],
  ["Модели", "локальный inference или ваш API-шлюз; выбор на этапе пилота"],
  ["Формат поставки", "контейнеры, helm-чарт, миграции и health-check"],
  ["Доступ", "роли и мандаты на задачу, журнал действий, аудит доступа"],
];

export default function CorePage() {
  return (
    <>
      <section className="border-b border-[var(--color-line)]">
        <div className="wrap pb-12 pt-12 md:pb-16 md:pt-16">
          <div className="eyebrow">продукт</div>
          <h1 className="display mt-4 max-w-[20ch]">Слой знаний для ИИ-агентов</h1>
          <p className="mt-6 max-w-[62ch] text-[16px] leading-relaxed text-[var(--color-ink)]/75">
            Cortex Core — программное ядро, на котором ИИ-агенты работают с корпоративными
            данными: онтология домена, граф знаний и фактов, память, контур исполнения и журнал решений.
            Разворачивается в вашем контуре и использует системы, которые уже есть.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/pilot" className="btn btn-primary">Обсудить пилот <span aria-hidden>→</span></Link>
            <a href="#scheme" className="btn btn-ghost">Смотреть схему</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-5 font-mono text-[12px] text-[var(--color-mute)]">
            <a href="#scheme" className="hover:text-[var(--color-ink)]">схема</a>
            <a href="#components" className="hover:text-[var(--color-ink)]">компоненты</a>
            <a href="#ontology" className="hover:text-[var(--color-ink)]">онтология</a>
            <a href="#interfaces" className="hover:text-[var(--color-ink)]">интерфейсы</a>
            <a href="#deploy" className="hover:text-[var(--color-ink)]">развёртывание</a>
          </div>
        </div>
      </section>

      <section id="scheme" className="border-y border-[var(--color-line)] bg-white/40">
        <div className="wrap py-12 md:py-14">
          <div className="grid gap-6 md:grid-cols-[0.42fr_0.58fr] md:items-end">
            <h2 className="h2 mt-4 max-w-[22ch]">Что происходит между вопросом и ответом</h2>
            <p className="max-w-[64ch] text-[15px] leading-relaxed text-[var(--color-mute)] md:pb-2">
              Пять шагов: вопрос, сбор данных, связи в графе, проверка правил, ответ с записью в журнал.
              Каждый шаг виден и объясним.
            </p>
          </div>
          <div className="mt-6">
            <CorePipeline />
          </div>
        </div>
      </section>

      <section id="components" className="wrap py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">компоненты</div>
            <h2 className="h2 mt-3 max-w-[24ch]">Пять частей одного ядра</h2>
          </div>
          <p className="max-w-[46ch] text-[13px] leading-relaxed text-[var(--color-mute)]">
            Пять частей складываются в три слоя: знания (онтология и граф), память, действие (контур и журнал). Каждая часть имеет собственный интерфейс и может развиваться отдельно.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {components.map((m) => (
            <article key={m.n} className="border border-[var(--color-line)] p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-[var(--color-mute)]">{m.n}</span>
                <h3 className="text-[18px] font-semibold">{m.name}</h3>
              </div>
              <div className="mt-1.5 font-mono text-[11px] uppercase tracking-wide text-[var(--color-acid-ink)]">{m.tech}</div>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-ink)]/80">{m.text}</p>
              <div className="mt-3 text-[12px] text-[var(--color-mute)]">→ {m.gives}</div>
            </article>
          ))}
          <article className="panel-soft flex flex-col justify-center p-6">
            <div className="text-[13px] font-semibold">Что получает бизнес</div>
            <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-[var(--color-ink)]/80">
              <li>· решение с источником, а не ответ «на слово»;</li>
              <li>· одни и те же цифры в заявке, сводке и отчёте;</li>
              <li>· опыт остаётся в системе, а не у ушедшего сотрудника;</li>
              <li>· каждое действие воспроизводимо: кто, почему, когда проверили.</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="ontology" className="wrap py-12">
        <div className="eyebrow">онтология</div>
        <h2 className="h2 mt-3 max-w-[22ch]">Модель домена, а не свалка файлов</h2>
        <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-[var(--color-ink)]/75">
          Восемь базовых типов закрывают большинство промышленных сценариев. Тип задаёт обязательные
          поля и допустимые связи, поэтому в модель не попадают записи без ключа, владельца и источника.
        </p>

        <div className="mt-8 grid gap-px overflow-hidden border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-4">
          {entities.map((e) => (
            <article key={e.type} className="bg-[var(--color-paper)] p-4">
              <h3 className="text-[15px] font-semibold">{e.type}</h3>
              <div className="mt-1 font-mono text-[12px] text-[var(--color-acid-ink)]">{e.key}</div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--color-mute)]">{e.ex}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-4">
          {[
            ["01", "Разбор источников", "Схемы, ключи, справочники, качество данных."],
            ["02", "Выделение сущностей", "Типы и атрибуты; спорные случаи подтверждает человек."],
            ["03", "Склейка", "Дедупликация по ключам и правилам сопоставления."],
            ["04", "Связи и проверка", "SHACL-валидация: сироты, разрывы, противоречия."],
          ].map(([n, t, d]) => (
            <div key={n} className="border-t border-[var(--color-ink)] pt-4">
              <div className="font-mono text-[11px] text-[var(--color-mute)]">{n}</div>
              <h3 className="mt-2 text-[14px] font-semibold">{t}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--color-mute)]">{d}</p>
            </div>
          ))}
        </div>
      </section>

{/* СВОЙСТВА */}
      <section className="wrap py-12">
        <h2 className="h2 mt-4 max-w-[24ch]">Проверяемость, непрерывность, права</h2>
        <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-[var(--color-mute)]">
          Три свойства, которые отличают работу с ядром от поиска по документам. Не «лучше», другой уровень
          ответственности за ответ.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {[
            {
              t: "Проверяемость",
              without: "Ответ приходит фрагментами: видно похожие абзацы, но не видно, как из них собран вывод.",
              with: "Путь по связям и журнал: источники, цепочка, версия модели и данных. Вывод можно объяснить и повторить.",
            },
            {
              t: "Непрерывность",
              without: "Каждый запрос начинается с нуля: состояние задачи и прошлые действия агента не сохраняются.",
              with: "Память трёх горизонтов и история решений по объекту: агент продолжает работу, а не переспрашивает.",
            },
            {
              t: "Права",
              without: "Доступ ограничивают на уровне документа или индекса, целиком.",
              with: "Права на сущности и роли проверяются при обходе: агент видит только разрешённое и действует в мандате задачи.",
            },
          ].map((i) => (
            <div key={i.t} className="border-t border-[var(--color-ink)] pt-5">
              <h3 className="h3">{i.t}</h3>
              <p className="mt-4 font-mono text-[12px] text-[var(--color-mute)]">без ядра</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-mute)]">{i.without}</p>
              <p className="mt-4 font-mono text-[12px] text-[var(--color-acid-ink)]">с ядром</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-ink)]/85">{i.with}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="interfaces" className="border-y border-[var(--color-line)] bg-white/40">
        <div className="wrap py-12">
          <div className="grid gap-10 md:grid-cols-[0.4fr_0.6fr]">
            <div>
              <div className="eyebrow">архитектура и контур</div>
              <h2 className="h2 mt-3 max-w-[18ch]">Встраивается в вашу архитектуру и работает в вашем контуре</h2>
              <p className="mt-4 text-[14px] leading-relaxed text-[var(--color-mute)]">
                Ядро не требует менять учётные системы: читает источники, отдаёт результат через стандартные интерфейсы, разворачивается в вашем контуре или приватном облаке.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2">
              {interfaces.map(([t, d]) => (
                <div key={t} className="bg-[var(--color-surface)] p-4">
                  <div className="font-mono text-[12px] font-semibold">{t}</div>
                  <div className="mt-1 text-[12px] leading-relaxed text-[var(--color-mute)]">{d}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 text-[12px] text-[var(--color-mute)]">
            {["ERP", "MES", "ECM", "1С", "SQL", "файловые хранилища", "SCADA", "почта"].map((x) => (
              <span key={x} className="border border-[var(--color-line)] px-2.5 py-1">{x}</span>
            ))}
          </div>
        <div className="mt-8 grid gap-px overflow-hidden border border-[var(--color-line)] bg-[var(--color-line)] md:grid-cols-2 lg:grid-cols-5">
          {deploy.map(([t, d]) => (
            <div key={t} className="bg-[var(--color-paper)] p-4">
              <div className="text-[13px] font-semibold">{t}</div>
              <div className="mt-1.5 text-[12px] leading-relaxed text-[var(--color-mute)]">{d}</div>
            </div>
          ))}
        </div>
        </div>
      </section>

      <section className="wrap pb-12">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-[var(--color-ink)] p-8">
          <div>
            <h2 className="h3">Показать на ваших данных</h2>
            <p className="mt-2 text-[14px] text-[var(--color-mute)]">Опишите вашу ситуацию и желаемый уровень автоматизации — покажем прототип, обсудим пилот.</p>
          </div>
          <Link href="/pilot" className="btn btn-primary">Обсудить пилот</Link>
        </div>
      </section>
    </>
  );
}

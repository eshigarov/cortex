// Единый источник терминов глоссария: якоря, подписи и словоформы для автоссылок.

export type GlossaryTerm = {
  slug: string;
  label: string;
  /** Регулярные фрагменты без границ слова; проверяются от длинных к коротким. */
  patterns: string[];
};

export const GLOSSARY: GlossaryTerm[] = [
  {
    slug: "ontologiya",
    label: "Онтология",
    patterns: ["онтологи(?:я|и|ю|ей|й)"],
  },
  {
    slug: "ontologiya-resheniy",
    label: "Онтология решений",
    patterns: ["онтологи(?:я|и|ю|ей|й) решений"],
  },
  {
    slug: "agent",
    label: "Агент",
    patterns: ["ии-агент(?:а|у|ом|е|ы|ов|ам|ами|ах)?", "агент(?:а|у|ом|е|ы|ов|ам|ами|ах)?"],
  },
  {
    slug: "mandat",
    label: "Мандат",
    patterns: ["мандат(?:а|у|ом|е|ы|ов|ам|ами|ах)?"],
  },
  {
    slug: "pamyat",
    label: "Память",
    patterns: ["памят(?:ь|и|ью|ей)"],
  },
  {
    slug: "kontekst",
    label: "Контекст",
    patterns: ["контекст(?:а|у|ом|е|ы|ов|ам|ами|ах)?"],
  },
  {
    slug: "provenans",
    label: "Провенанс",
    patterns: ["провенанс(?:а|у|ом|е|ы|ов|ам|ами|ах)?"],
  },
  {
    slug: "graf-znaniy",
    label: "Граф знаний",
    patterns: ["граф(?:а|у|ом|е|ы|ов|ам|ами|ах)? знаний"],
  },
  {
    slug: "zhurnal-resheniy",
    label: "Журнал решений",
    patterns: [
      "журнал(?:а|у|ом|е|ы|ов|ам|ами|ах)? решений",
      "журнал(?:а|у|ом|е|ы|ов|ам|ами|ах)?",
    ],
  },
  {
    slug: "mozg-kompanii",
    label: "Мозг компании",
    patterns: ["мозг(?:а|у|ом|е|и)? компании"],
  },
  {
    slug: "chelovek-v-konture",
    label: "Человек в контуре",
    patterns: ["человек(?:а|у|ом|е)? в контуре"],
  },
];

/** Сейчас подчёркиваем только эти статьи (решение от 10.12). */
export const ACTIVE_SLUGS = new Set([
  "ontologiya",
  "ontologiya-resheniy",
  "provenans",
  "graf-znaniy",
]);

/** Границы слова: не срабатываем внутри других слов и составных через дефис. */
const LEFT = "(?<![\\p{L}\\p{N}_-])";
const RIGHT = "(?![\\p{L}\\p{N}_-])";

export function buildGlossaryRegex(): RegExp {
  const parts = GLOSSARY.filter((t) => ACTIVE_SLUGS.has(t.slug))
    .flatMap((t) => t.patterns)
    .sort((a, b) => b.length - a.length);
  return new RegExp(`${LEFT}(?:${parts.join("|")})${RIGHT}`, "giu");
}

const matchers = GLOSSARY.filter((t) => ACTIVE_SLUGS.has(t.slug)).map((t) => ({
  ...t,
  re: new RegExp(`^(?:${t.patterns.join("|")})$`, "iu"),
}));

export function termForWord(word: string): GlossaryTerm | null {
  return matchers.find((m) => m.re.test(word)) ?? null;
}

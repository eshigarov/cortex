"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { buildGlossaryRegex, termForWord } from "./glossary-data";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const SKIP = [
  "a",
  "button",
  "code",
  "pre",
  "kbd",
  "samp",
  "script",
  "style",
  "textarea",
  "input",
  "select",
  "option",
  "nav",
  "footer",
  "header",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "[role='heading']",
  ".display",
  ".font-mono",
  ".eyebrow",
  "[aria-hidden='true']",
  "[data-gloss-skip]",
].join(",");

/**
 * Расставляет по тексту страницы ссылки на словарные статьи.
 * Ссылки ведут на /glossary/#slug и подчёркнуты как обычные ссылки.
 */
export function GlossaryAutoLink() {
  const pathname = usePathname() || "";

  useEffect(() => {
    if (/\/glossary\/?$/.test(pathname)) return;
    const main = document.querySelector("main");
    if (!main || main.dataset.glossDone === "1") return;
    main.dataset.glossDone = "1";

    const re = buildGlossaryRegex();
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const el = node.parentElement;
        const value = node.nodeValue;
        if (!el || !value || value.trim().length < 3) return NodeFilter.FILTER_REJECT;
        if (el.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);

    for (const node of nodes) {
      const source = node.nodeValue || "";
      re.lastIndex = 0;
      if (!re.test(source)) continue;
      re.lastIndex = 0;

      const frag = document.createDocumentFragment();
      let cursor = 0;
      let match: RegExpExecArray | null;

      while ((match = re.exec(source))) {
        const word = match[0];
        const term = termForWord(word);
        if (!term) continue;
        if (match.index > cursor) {
          frag.appendChild(document.createTextNode(source.slice(cursor, match.index)));
        }
        const a = document.createElement("a");
        a.className = "gloss-link";
        a.href = `${BASE}/glossary/#${term.slug}`;
        a.title = `${term.label} — определение в глоссарии`;
        a.textContent = word;
        frag.appendChild(a);
        cursor = match.index + word.length;
      }

      if (!cursor) continue;
      if (cursor < source.length) {
        frag.appendChild(document.createTextNode(source.slice(cursor)));
      }
      node.parentNode?.replaceChild(frag, node);
    }
  }, [pathname]);

  return null;
}

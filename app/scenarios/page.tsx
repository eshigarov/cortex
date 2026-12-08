import type { Metadata } from "next";
import ScenariosExplorer from "@/components/scenarios-explorer";

export const metadata: Metadata = {
  title: "Сценарии применения Cortex",
  description:
    "Десять сценариев: производство, логистика, лизинг, проектирование, ритейл, энергетика, нефтегаз, страхование, фарма, договорная работа. Фильтры по отрасли и направлению, эффект и метрики пилота.",
};

export default function ScenariosPage() {
  return (
    <section className="wrap py-12">
      <h1 className="display mt-4 max-w-[26ch]">Что можно автоматизировать с Cortex</h1>
      <p className="mt-6 max-w-[68ch] text-[16px] leading-relaxed text-[var(--color-mute)]">
        Примеры процессов и сценариев в различных отраслях и доменах.
      </p>
      <ScenariosExplorer />
    </section>
  );
}

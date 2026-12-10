"use client";

import { usePathname } from "next/navigation";
import { SiteNav } from "./site-nav";
import { SiteFooter } from "./site-footer";
import { GlossaryAutoLink } from "./glossary-autolink";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "";
  const bare = path.startsWith("/yc");
  if (bare) return <>{children}</>;
  return (
    <>
      <SiteNav />
      <main>
        {children}
        <GlossaryAutoLink />
      </main>
      <SiteFooter />
    </>
  );
}

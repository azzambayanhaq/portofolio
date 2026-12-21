"use client";

import Link from "next/link";
import { useSyncExternalStore, type ComponentProps } from "react";
import type { navItems } from "@/data/site";

// Sesuaikan dengan md:hidden pada kumpulan bagian di beranda.
const mobileQuery = "(width < 48rem)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

type SectionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  section: (typeof navItems)[number]["id"];
};

export function SectionLink({ section, ...props }: SectionLinkProps) {
  const mobile = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(mobileQuery).matches,
    () => false,
  );

  if (mobile) return <a href={`/#${section}`} {...props} />;
  return <Link href={`/${section}`} {...props} />;
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Overview", hint: "P&L by channel" },
  { href: "/inventory", label: "Inventory", hint: "Cover and reorders" },
  { href: "/onboarding", label: "Customer onboarding", hint: "Checks and ERP write-back" },
  { href: "/close", label: "Monthly close", hint: "Statement classification" },
  { href: "/about", label: "About this demo", hint: "How it is built" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible md:px-4 md:pb-0">
      {LINKS.map((l) => {
        const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`shrink-0 rounded-lg px-3 py-2 transition-colors ${
              active ? "bg-brand text-white" : "text-foreground hover:bg-brand-soft"
            }`}
          >
            <div className="text-sm font-semibold">{l.label}</div>
            <div className={`hidden text-xs md:block ${active ? "text-white/75" : "text-muted"}`}>{l.hint}</div>
          </Link>
        );
      })}
    </nav>
  );
}

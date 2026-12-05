"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { nav, services, site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const link = "text-[15px] font-medium text-muted transition-colors hover:text-ink";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight" aria-label={`${site.brand}, accueil`}>
          {/* <span className="grid size-8 place-items-center rounded-lg bg-brand text-sm font-extrabold text-on-brand">N</span> */}
          {site.brand}
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
          <Link href="/#a-propos" className={link}>À propos</Link>
          <div className="group relative">
            <button type="button" className={`${link} inline-flex items-center gap-1`} aria-haspopup="true">
              Services <ChevronDown size={16} aria-hidden />
            </button>
            <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-line bg-surface p-2 shadow-xl">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="block rounded-xl px-4 py-2.5 text-[15px] font-medium hover:bg-soft">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {nav.slice(1).map((item) => (
            <Link key={item.href} href={item.href} className={link}>{item.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/#simulateur" className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-strong sm:inline-flex">
            Demander un devis
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line bg-surface lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="max-h-[80vh] overflow-y-auto border-t border-line bg-bg px-5 pb-6 pt-3 lg:hidden">
          <ul>
            <li><Link href="/#a-propos" onClick={close} className="block border-b border-line py-4 text-lg font-medium">À propos</Link></li>
            <li className="border-b border-line py-4">
              <p className="text-lg font-medium">Services</p>
              <ul className="mt-2 space-y-1 pl-3">
                {services.map((s) => (
                  <li key={s.slug}><Link href={`/services/${s.slug}`} onClick={close} className="block py-2 text-muted">{s.title}</Link></li>
                ))}
              </ul>
            </li>
            {nav.slice(1).map((item) => (
              <li key={item.href}><Link href={item.href} onClick={close} className="block border-b border-line py-4 text-lg font-medium">{item.label}</Link></li>
            ))}
          </ul>
          <Link href="/#simulateur" onClick={close} className="mt-5 flex justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-on-brand">
            Demander un devis
          </Link>
        </nav>
      )}
    </header>
  );
}

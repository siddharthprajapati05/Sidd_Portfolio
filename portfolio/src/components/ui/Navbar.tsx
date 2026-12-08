"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems } from "~/data/navigation";
import { personalInfo } from "~/data/personal";
import { useActiveSection } from "~/hooks/useActiveSection";

const sections = navItems.map(({ href }) => href.slice(1));
const noSections: string[] = [];
const links = [...navItems, { label: "Blog", href: "/blog" }];

export function Navbar() {
  const path = usePathname();
  const isHome = path === "/";
  const active = useActiveSection(isHome ? sections : noSections);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 36);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  const hrefFor = (href: string) => href.startsWith("#") && !isHome ? `/${href}` : href;
  const current = (href: string) => isHome && href === `#${active || "hero"}` ? "location" : href === "/blog" && path.startsWith("/blog") ? "page" : undefined;
  return (
    <header className="universe-nav" data-scrolled={scrolled}>
      <nav className="universe-shell nav-inner" aria-label="Main navigation">
        <Link href={isHome ? "#hero" : "/"} className="nav-brand" aria-label={`${personalInfo.name} home`}>
          <span className="nav-monogram">SP</span><span>Neural Universe</span>
        </Link>
        <div className="nav-links">
          {links.map(({ label, href }) => (
            <Link key={href} href={hrefFor(href)} data-magnetic aria-current={current(href)}>{label}</Link>
          ))}
        </div>
        <a className="nav-resume" data-magnetic href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">Resume <ArrowUpRight size={14} /></a>
        <button className="nav-menu" aria-haspopup="dialog" aria-controls="mobile-menu" aria-label="Open navigation" onClick={() => menu.current?.showModal()}><Menu size={23} /></button>
      </nav>
      <dialog ref={menu} id="mobile-menu" className="nav-dialog" aria-label="Navigation menu">
        <div className="nav-dialog-top"><span className="eyebrow">Neural Universe</span><button aria-label="Close navigation" onClick={() => menu.current?.close()}><X /></button></div>
        <nav aria-label="Mobile navigation">
          {links.map(({ label, href }) => (
            <Link key={href} href={hrefFor(href)} aria-current={current(href)} onClick={() => menu.current?.close()}>{label} <ArrowUpRight size={18} /></Link>
          ))}
          <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" onClick={() => menu.current?.close()}>Resume <ArrowUpRight size={18} /></a>
        </nav>
      </dialog>
    </header>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

export function Header() {
  return <header className="site-header"><div className="container header-inner"><Link className="brand" href="/"><span>IHS</span><strong>59</strong></Link><nav aria-label="Main navigation"><Link href="/#about">About</Link><Link href="/competitions">Competitions</Link><Link href="/apply">Apply</Link><Link href="/#artists">Artists</Link><Link href="/#schedule">Schedule</Link><Link href="/#visit">Visit</Link></nav><Link className="header-cta" href="/#register">Register <span>↗</span></Link><details className="mobile-menu"><summary>Menu</summary><div><Link href="/#about">About</Link><Link href="/competitions">Competitions</Link><Link href="/apply">Apply</Link><Link href="/#artists">Artists</Link><Link href="/#schedule">Schedule</Link><Link href="/#visit">Visit</Link></div></details></div></header>;
}

export function Footer() {
  return <footer><div className="container footer-grid"><div><Link className="brand footer-brand" href="/"><span>IHS</span><strong>59</strong></Link><p>The 59th International Horn Symposium<br />Date and location to be announced</p></div><div><h3>Explore</h3><Link href="/competitions">Competitions</Link><Link href="/apply">Apply & perform</Link><Link href="/#schedule">Schedule concept</Link></div><div><h3>Project status</h3><p>Discovery prototype<br />Content subject to confirmation</p></div></div><div className="container footnote"><span>Prototype for stakeholder discovery</span><span>International Horn Symposium concept</span></div></footer>;
}

export function StatusPill({ children }: { children: ReactNode }) { return <span className="status-pill">{children}</span>; }

export function Card({ index, title, copy, href, dark = false }: { index: string; title: string; copy: string; href: string; dark?: boolean }) {
  return <Link className={`info-card ${dark ? "dark-card" : ""}`} href={href}><span>{index}</span><h3>{title}</h3><p>{copy}</p><b>Learn more ↗</b></Link>;
}

export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <section className="page-hero"><div className="container"><p className="eyebrow light">{eyebrow}</p><h1>{title}</h1><p>{copy}</p></div></section>;
}

export function Breadcrumb({ children }: { children: ReactNode }) { return <div className="container breadcrumb"><Link href="/">IHS 59</Link><span>/</span>{children}</div>; }

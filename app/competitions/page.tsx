import Link from "next/link";
import { Breadcrumb, Footer, Header, PageHero, StatusPill } from "../components";
import { competitionGroups } from "../content";

export default function CompetitionsPage() {
  return <main><Header /><PageHero eyebrow="IHS 59 Competitions" title="Choose your stage." copy="Competition categories are confirmed. Rules, repertoire, dates, and entry details remain subject to organizer approval." /><Breadcrumb>Competitions</Breadcrumb>
    <section className="section page-section"><div className="container"><div className="section-head"><div><p className="eyebrow">Competition overview</p><h2>Find the division that fits.</h2></div><p>Every division will explain eligibility and materials before linking to its Google Form.</p></div>
      <div className="category-grid">{competitionGroups.map((group, i) => <article className="category-card" key={group.name}><span className="category-number">{String(i + 1).padStart(2, "0")}</span><div><StatusPill>Details coming soon</StatusPill><h3>{group.name}</h3><ul>{group.divisions.map(div => <li key={div}>{div}{group.name === "Quartet" && div === "High School" ? <Link href="/competitions/quartet-high-school">View example →</Link> : <span>Information later</span>}</li>)}</ul></div></article>)}</div>
    </div></section>
    <section className="section process-band"><div className="container"><p className="eyebrow light">A clearer entry process</p><h2>Understand. Prepare. Apply.</h2><div className="process-grid"><div><span>1</span><h3>Check eligibility</h3><p>Know which division is right before starting.</p></div><div><span>2</span><h3>Gather materials</h3><p>See every requirement in one checklist.</p></div><div><span>3</span><h3>Enter via Google Forms</h3><p>Move to the external form with no surprises.</p></div></div></div></section><Footer /></main>;
}

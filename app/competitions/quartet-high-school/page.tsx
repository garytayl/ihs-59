import { Breadcrumb, Footer, Header, PageHero, StatusPill } from "../../components";

const sections = [
  ["Eligibility", "Eligibility requirements to be confirmed by the organizers."],
  ["Repertoire", "Repertoire, instrumentation, duration, and edition requirements coming soon."],
  ["Required materials", "The complete recording, document, and participant information checklist will appear here before entries open."],
  ["Awards & judging", "Judging format, feedback, awards, and announcement process to be confirmed."],
];

export default function CompetitionDetail() {
  return <main><Header /><PageHero eyebrow="Quartet Competition · High School" title="Prepare with confidence." copy="This page demonstrates how each competition will explain the complete entry process before sending applicants to Google Forms." /><Breadcrumb><a href="/competitions">Competitions</a> / Quartet / High School</Breadcrumb>
  <section className="section detail-section"><div className="container detail-grid"><div><StatusPill>Application details coming soon</StatusPill><h2>High School Quartet</h2><p className="large-copy">A confirmed IHS 59 competition division. Specific rules, dates, repertoire, and prizes are still in development and will not be inferred.</p><div className="detail-panels">{sections.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="faq"><p className="eyebrow">Frequently asked questions</p>{["Do I need to register for the symposium?", "What counts as a complete entry?", "When will results be announced?"].map(q => <details key={q}><summary>{q}<span>+</span></summary><p>Answer to be confirmed before applications open.</p></details>)}</div></div><aside className="entry-panel"><p className="eyebrow light">Entry status</p><h3>Not yet open</h3><dl><div><dt>Deadline</dt><dd>To be announced</dd></div><div><dt>Time zone</dt><dd>To be confirmed</dd></div><div><dt>Entry fee</dt><dd>To be confirmed</dd></div><div><dt>Notification</dt><dd>Timeline coming soon</dd></div></dl><button disabled>Google Form not yet available</button><small>The live page will disclose Google-account and upload requirements here.</small></aside></div></section><Footer /></main>;
}

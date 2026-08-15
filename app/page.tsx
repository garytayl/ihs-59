import Link from "next/link";
import { Card, Footer, Header, StatusPill } from "./components";
import { competitionGroups, deadlines } from "./content";
import { MagneticLink, PhaseSwitcher } from "./experience";

export default function Home() {
  return (
    <main>
      <Header />
      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow light">The 59th International Horn Symposium</p>
            <h1>One instrument.<br /><em>A world of voices.</em></h1>
            <p className="hero-lede">A global gathering for horn players, teachers, makers, students, and enthusiasts. Event details are being shaped now.</p>
            <div className="actions">
              <MagneticLink href="#register">Register interest <span>↗</span></MagneticLink>
              <Link className="button button-ghost" href="/apply">Explore applications</Link>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract placeholder for symposium performance photography">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="bell-shape"><span>59</span></div>
            <p>Performance photography<br />to be commissioned</p>
          </div>
        </div>
        <div className="container hero-meta">
          <div><span>Date</span><strong>To be announced</strong></div>
          <div><span>Location</span><strong>To be confirmed</strong></div>
          <div><span>Status</span><strong>Discovery phase</strong></div>
        </div>
      </section>

      <div className="signal-strip" aria-label="Current symposium status"><div className="signal-track"><span>DATE TO BE ANNOUNCED</span><i>◌</i><span>LOCATION TO BE CONFIRMED</span><i>◌</i><span>APPLICATION DETAILS COMING SOON</span><i>◌</i><span>DISCOVERY PROTOTYPE</span><i>◌</i><span>DATE TO BE ANNOUNCED</span><i>◌</i><span>LOCATION TO BE CONFIRMED</span></div></div>

      <section className="quickbar" aria-label="Primary pathways">
        <div className="container quick-grid">
          <Link href="#register"><span>01</span><strong>Attend</strong><small>Participant registration</small><b>→</b></Link>
          <Link href="/apply"><span>02</span><strong>Apply</strong><small>Perform & participate</small><b>→</b></Link>
          <Link href="/competitions"><span>03</span><strong>Compete</strong><small>Seven divisions</small><b>→</b></Link>
          <Link href="#schedule"><span>04</span><strong>Schedule</strong><small>Coming in phase two</small><b>→</b></Link>
        </div>
      </section>

      <section className="section intro reveal" id="about">
        <div className="container split">
          <div><p className="eyebrow">About IHS 59</p><h2>A symposium built around participation.</h2></div>
          <div className="prose"><p>IHS 59 will continue a gathering tradition that brings the international horn community together to perform, listen, learn, exchange ideas, and connect across generations.</p><p>This concept creates one clear place to understand the event, register, apply to perform, and enter a competition—then evolves into a practical event-week guide.</p></div>
        </div>
      </section>

      <section className="manifesto reveal" aria-label="Symposium idea"><div className="manifesto-line"><span>Listen.</span><span>Learn.</span><span>Perform.</span><span>Belong.</span></div></section>

      <section className="section video-section reveal">
        <div className="container">
          <div className="video-placeholder">
            <div className="play" aria-hidden="true">▶</div>
            <div><p className="eyebrow light">The sound of IHS 59</p><h2>Promo video coming soon</h2><p>Captioned film and transcript will appear here.</p></div>
          </div>
        </div>
      </section>

      <section className="section reveal" id="artists">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">Artists</p><h2>The community takes the stage.</h2></div><p>Featured and contributing artists will be announced as the program develops.</p></div>
          <div className="artist-grid">
            {["Featured artist", "Featured artist", "Contributing artists"].map((label, i) => <div className={`artist-card artist-${i + 1}`} key={i}><div className="artist-mark">{String(i + 1).padStart(2, "0")}</div><div><StatusPill>To be announced</StatusPill><h3>{label}</h3></div></div>)}
          </div>
        </div>
      </section>

      <section className="section participation reveal">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow light">Take part</p><h2>There is more than one way to belong here.</h2></div><Link className="text-link light" href="/apply">See all applications →</Link></div>
          <div className="participation-grid">
            <Card index="01" title="Contributing artists" copy="Propose a performance, presentation, or other contribution." href="/apply/contributing-artists" dark />
            <Card index="02" title="Masterclass participation" copy="Request an opportunity to perform in a symposium masterclass." href="/apply" dark />
            <Card index="03" title="Other applications" copy="Additional opportunities will appear here as they are confirmed." href="/apply" dark />
          </div>
        </div>
      </section>

      <section className="section reveal" id="competitions">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">Competitions</p><h2>Seven paths. One clear starting point.</h2></div><Link className="text-link" href="/competitions">View competition overview →</Link></div>
          <div className="competition-list">
            {competitionGroups.map((group, i) => <Link href="/competitions" key={group.name}><span>{String(i + 1).padStart(2, "0")}</span><strong>{group.name}</strong><small>{group.divisions.join(" · ")}</small><b>↗</b></Link>)}
          </div>
        </div>
      </section>

      <section className="section deadlines reveal">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">Dates & status</p><h2>Know what is open—before you click.</h2></div><p>Every opportunity will show its status, deadline, and what to prepare before handing off to Google Forms.</p></div>
          <div className="deadline-grid">{deadlines.map(item => <div className="deadline-card" key={item.title}><StatusPill>{item.status}</StatusPill><h3>{item.title}</h3><p>{item.date}</p><small>{item.note}</small></div>)}</div>
        </div>
      </section>

      <section className="section phase-section reveal"><div className="container"><div className="section-head"><div><p className="eyebrow">A living event site</p><h2>One site. Three distinct jobs.</h2></div><p>The experience changes as the symposium moves from anticipation to event week to archive.</p></div><PhaseSwitcher /></div></section>

      <section className="section visit reveal" id="visit">
        <div className="container visit-grid"><div><p className="eyebrow light">Plan your visit</p><h2>Your route to IHS 59 starts here.</h2><p>Venue, lodging, local transportation, accessibility, and travel guidance will be brought together in one practical guide.</p><span className="muted-label">Location to be confirmed</span></div><div className="map-placeholder"><i /><span>Venue map<br />coming later</span></div></div>
      </section>

      <section className="section mobile-concept reveal" id="schedule">
        <div className="container mobile-grid">
          <div><p className="eyebrow">Event-week mode</p><h2>The brochure becomes a field guide.</h2><p>During the symposium, the mobile homepage shifts toward what attendees need now: today’s program, changes, maps, and urgent information.</p><ul className="check-list"><li>Today-first schedule</li><li>Visible room and time changes</li><li>One-tap venue directions</li><li>Last-updated timestamp</li></ul></div>
          <div className="phone" aria-label="Mobile event-week homepage concept"><div className="phone-top"><span>IHS 59</span><b>☰</b></div><div className="live-alert"><b>Program update</b><span>One schedule change posted · 8:42 AM</span></div><p className="phone-eyebrow">Today at the symposium</p><h3>Good morning.</h3><div className="phone-event"><time>8:30</time><div><b>Guided warm-up</b><span>Venue to be confirmed</span></div></div><div className="phone-event"><time>10:00</time><div><b>Featured masterclass</b><span>Details coming later</span></div></div><button>View today’s schedule →</button><div className="phone-nav"><span>Today</span><span>Map</span><span>Updates</span></div></div>
        </div>
      </section>

      <section className="program-glimpse reveal"><div className="container"><div className="program-top"><p className="eyebrow light">Program texture</p><span>Schedule content to be confirmed</span></div><div className="program-row"><time>Morning</time><strong>Warmups · talks · masterclasses</strong><span>Explore</span></div><div className="program-row"><time>Afternoon</time><strong>Competitions · recitals · exhibits</strong><span>Discover</span></div><div className="program-row"><time>Evening</time><strong>Featured artist concerts</strong><span>Listen</span></div></div></section>

      <section className="section sponsors"><div className="container"><p className="eyebrow">With support from</p><div className="sponsor-row"><span>Sponsor<br />to be confirmed</span><span>Partner<br />to be confirmed</span><span>Exhibitor<br />information later</span></div></div></section>
      <section className="final-cta" id="register"><div className="container"><p className="eyebrow light">Join the gathering</p><h2>Be part of IHS 59.</h2><p>Registration details are coming soon. This prototype demonstrates the future registration pathway.</p><button className="button button-gold" disabled>Registration not yet open</button></div></section>
      <Footer />
    </main>
  );
}

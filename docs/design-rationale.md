# IHS 59 Discovery Prototype — Design Rationale

## Visual direction

The prototype treats IHS 59 as an international performance gathering rather than a university department or corporate conference. Deep forest and ink tones create the atmosphere of a concert hall; aged paper and restrained brass-gold accents connect to the material qualities of the horn without turning the interface into an instrument illustration. Editorial serif headlines carry cultural weight, while a compact sans serif keeps actions, statuses, and operational information precise.

Abstract circles, arcs, radiating lines, and the cropped bell-like hero form suggest breath, resonance, tubing, and projection. They are deliberately nonliteral so commissioned performance photography can later become the emotional center without forcing a redesign.

## Information hierarchy

The first concept is intentionally narrower than the full preliminary sitemap. It demonstrates the questions a prospective attendee or participant asks first:

1. What is IHS 59?
2. How do I attend?
3. How do I apply to perform?
4. How do I enter a competition?
5. Where are the current deadlines and statuses?
6. What does the site become during the event?

The homepage therefore moves from identity and primary actions into introduction, promo film, artists, participation, competitions, deadlines, travel, and a registration close. The four high-priority pathways—Attend, Apply, Compete, and Schedule—sit directly below the hero.

## Reusable content model

The prototype keeps repeated content in `app/content.ts`: competition groups/divisions, application types, and deadline/status cards. Reusable components provide the header, footer, page hero, breadcrumbs, cards, and status pills. Production content can later evolve into structured records for people, events, venues, competitions, applications, deadlines, alerts, and sponsors without rebuilding the page hierarchy.

Competition and application detail pages share an operational pattern:

- context and eligibility
- materials or repertoire requirements
- dates and timezone
- judging or selection process
- FAQ
- explicit status
- clearly labeled Google Forms handoff

The controls are disabled in the prototype because no live organizer-approved forms or dates were provided.

## Mobile strategy

The mobile layout prioritizes readable editorial type, full-width actions, single-column cards, and touch-sized controls. It does not depend on wide schedule tables. The homepage includes a purpose-built event-week phone concept: a current update banner, today-first events, venue context, and bottom navigation for Today, Map, and Updates.

This phase shift is a core product idea. Before the event, the homepage supports awareness, applications, and registration. During the event, it becomes a field guide centered on current schedule information and changes.

## Motion and interaction language

Motion is based on breath, resonance, and performance preparation rather than generic technology effects. The opening sequence expands and contracts like a breath; orbit lines suggest sound radiating from a bell; the status ticker behaves like a live event signal; and sections arrive with restrained editorial reveals. The before/during/after switcher makes the phase-based content strategy tangible instead of merely describing it.

Pointer-responsive calls to action, tactile competition rows, floating mobile hardware, and the continuous scroll indicator give the interface physical presence. Every animation has a reduced-motion fallback, and no essential content or navigation depends on animation completing.

## Precedent lessons reflected

- **IHS 54:** Preserve the breadth of real event tasks, explain prices/policies before external checkout, and pair a responsive schedule with a later downloadable program.
- **IHS 55:** Make deadlines and statuses prominent, and use artist/editorial storytelling to build anticipation.
- **IHS 56–57:** Avoid relying on a short-lived campaign domain as the only event record.
- **IHS 58:** Retain a durable society-owned event record and explain the symposium clearly to newcomers.
- **Across sites:** Keep registration, applications, and competition entry distinct; never use a PDF as the only live schedule; and do not expose unexplained external forms.

## Subject to stakeholder discovery

The following remain deliberately unresolved: date, host, location, venue, theme approval, artists, photography, registration categories and pricing, competition eligibility/rules/repertoire/prizes, application materials, deadlines/timezones, sponsor tiers, lodging, policies, form ownership, review workflows, notifications, privacy/retention, promo video brief, and final logo system.

The prototype is a conversation artifact. It shows how approved content would behave and feel; it is not a production event-management system.

# IHS 59 Preliminary Sitemap

_Status: provisional for discovery. It combines confirmed organizer requirements with recurring symposium-site patterns. Unconfirmed event facts are deliberately omitted._

## Confirmed Scope

- Website for IHS 59
- Logo and promo video
- Google Forms for contributing artists, participant registration, masterclass performance participation requests, and other applications
- Quartet competitions: High School, University, Enthusiast
- Ensemble competitions: University, Enthusiast
- Jazz competition
- Natural horn competition
- Additional requirements may be added

The logo and promo video are project deliverables, but their creative brief, production, placement, accessibility, and approval workflow still require discovery.

## Recommended Primary Navigation

1. **Home**
2. **Attend**
3. **Artists & Program**
4. **Schedule**
5. **Apply & Perform**
6. **Competitions**
7. **Plan Your Visit**
8. **Exhibit & Sponsor**

Persistent actions: **Register**, **Search**, and—when needed—**Latest Updates**. On small screens, keep Register and Schedule reachable without opening several nested menus.

## Page Tree

```text
Home
├── Event identity: IHS 59, confirmed place/date when approved
├── Status / urgent update banner
├── Primary actions: Register, Apply, Compete, View Schedule
├── Promo video (captioned; transcript available)
├── Featured artist preview
├── Key deadlines
├── Travel/venue preview
├── Sponsors preview
└── Contact / newsletter signup

Attend
├── Registration overview
│   ├── Attendee categories and inclusions [TBD]
│   ├── Rates and deadlines [TBD]
│   ├── Policies / refunds / substitutions [TBD]
│   └── Participant Registration — Google Form
├── What to expect
├── First-time attendee guide
├── Youth / minors / accompanying adults [if applicable]
├── Accessibility
└── FAQ

Artists & Program
├── Featured Artists
├── Contributing Artists
├── Ensembles / guest musicians [if applicable]
├── Artist profile template
│   ├── Name, role, image and alt text
│   ├── Short and full bio
│   ├── Website/social links [optional]
│   └── Linked schedule appearances
└── Program overview / repertoire highlights [when confirmed]

Schedule
├── All Events
├── By Day
├── By Type: concert, recital, masterclass, competition, lecture, exhibit, social
├── By Venue
├── My Schedule / calendar export [optional]
├── Schedule Changes
└── Downloadable Program [late-stage snapshot]

Apply & Perform
├── Application Hub (all statuses and deadlines)
├── Contributing Artist Applications
│   ├── Requirements / eligibility [TBD]
│   ├── Materials checklist [TBD]
│   ├── Deadline and selection timeline [TBD]
│   └── Google Form
├── Masterclass Performance Participation Requests
│   ├── Masterclasses / eligibility [TBD]
│   ├── Repertoire/materials [TBD]
│   ├── Deadline and selection timeline [TBD]
│   └── Google Form
└── Other Applications
    ├── Landing page per application type
    └── Google Form per approved workflow

Competitions
├── Competition Overview
├── Shared Rules / policies [only if genuinely shared]
├── Quartet Competition
│   ├── High School
│   ├── University
│   └── Enthusiast
├── Ensemble Competition
│   ├── University
│   └── Enthusiast
├── Jazz Competition
├── Natural Horn Competition
├── Results [publish only with consent/policy]
└── Competition FAQ

Plan Your Visit
├── Host Institution / City / Country [TBD]
├── Venues & Campus Map
├── Lodging [TBD]
├── Getting Here: air, rail, road, local transit [TBD]
├── Parking / shuttles [TBD]
├── Food & Dining [TBD]
├── Accessibility routes and accommodations
├── Local Information
├── International Travel / visa guidance [if applicable]
└── Emergency and on-site contacts [publish at appropriate phase]

Exhibit & Sponsor
├── Exhibitor Information
│   ├── Packages / rules / dates [TBD]
│   ├── Venue / load-in / shipping [TBD]
│   └── Application or registration [system TBD]
├── Exhibitor Directory
├── Sponsorship Opportunities [TBD]
└── Sponsors

About
├── About IHS 59
├── Host / organizing team [TBD]
├── About the International Horn Society
├── News & Updates
├── Contact
└── Media / press kit (logo, approved images, promo video) [if desired]

Policies
├── Accessibility statement
├── Privacy / Google Forms data notice
├── Code of conduct / harassment policy
├── Photo, audio and video policy
├── Refund / cancellation / force majeure
├── Terms
└── Cookie notice [if required by actual implementation/jurisdictions]
```

## Competition Page Template

Every competition category should answer the following before linking to its Google Form:

1. Who may enter (age, education/status, geography, membership, ensemble size)
2. Repertoire, instrumentation, duration, and edition rules
3. Round format, dates, and location
4. What to prepare/upload and accepted file/link formats
5. Fee and whether event registration is also required
6. Deadline with timezone and late/incomplete-entry policy
7. Judging, prizes, feedback, and notification timeline
8. Accompanist/equipment/logistics responsibility
9. Privacy, recording, publicity, and minors’ consent
10. Contact and accommodation route
11. Form status: not open / open / closing soon / closed / results posted

## Google Forms Architecture

Do not expose a bare list of Google Forms. Use one first-party landing page per task, then hand off with an explicit label such as “Continue to the Contributing Artist Google Form.”

Maintain an internal registry with:

| Field | Purpose |
|---|---|
| Form name and category | Prevent similar forms being confused |
| Owner and backup owner | Operational accountability |
| Public landing-page URL | Canonical instructions |
| Google Form URL and response sheet | Transaction destination |
| Open/close timestamp + timezone | Reliable status automation |
| Login/file-upload requirement | Avoid surprise Google-account barriers |
| Confirmation message/email | Set expectations after submission |
| Notification date | Reduce support email |
| Privacy/retention owner | Handle applicant data responsibly |
| Test submission date/status | Launch quality control |

Recommended form-grouping principle: separate forms when eligibility, reviewers, deadlines, required uploads, or confirmation messages differ. Do not force all competitions into one branching mega-form unless stakeholders have validated it on mobile and the response sheet remains operationally clear.

## Homepage Content Priority by Phase

| Phase | Primary homepage emphasis |
|---|---|
| Announcement | Identity, confirmed location/date, save-the-date, email updates |
| Applications open | Deadlines, contributing artist/masterclass/application CTAs |
| Registration open | Register CTA, rates, lodging, application statuses |
| Program release | Artists, searchable schedule, venue planning |
| Event week | Today’s schedule, changes, maps, urgent contact |
| Post-event | Thank-you, results, media, final program archive, IHS 60 link |

## Content Model

Use structured records rather than duplicated prose:

- **Person:** name, role, image/alt, bios, links, appearances
- **Event:** title, type, start/end, venue, participants, description, access/ticket status, last updated
- **Venue:** name, room, address, coordinates, capacity, accessibility, transit, map
- **Competition:** category, eligibility, rules, repertoire, rounds, deadline, fee, prizes, form status/URL
- **Application:** type, requirements, deadline, selection timeline, form status/URL
- **Deadline:** label, timestamp/timezone, related page, status
- **Alert/change:** severity, message, affected event/page, publish/expire time
- **Sponsor/exhibitor:** name, tier/type, logo/alt, URL, booth/location
- **FAQ/policy:** topic, audience, owner, review date

## Discovery Questions

These decisions materially affect scope and should not be guessed:

- Who owns the domain, hosting, analytics, content entry, form responses, and post-event archive?
- What are the confirmed host, city/country, dates, venues, theme, and approval chain?
- Which registration categories, prices, discounts, taxes/currencies, refunds, and capacity limits apply?
- Must applicants register before applying or only after acceptance?
- What differentiates each competition category, and do any share rules or forms?
- Are IHS membership, age, enrollment, residency, repertoire, instrumentation, or ensemble-size restrictions involved?
- Which file uploads are needed, and can all applicants use Google accounts?
- Who reviews each form, when are notifications sent, and how are corrections/withdrawals handled?
- Are minors’ consent, visas, accessibility accommodations, privacy retention, or international data-transfer rules in scope?
- Will there be ticketed public concerts, livestreaming, recordings, or a personal schedule?
- How will schedule changes be approved, published, and pushed to attendees during event week?
- Which exhibitors, sponsors, ads, volunteers, tours, meals, housing, shuttles, merchandise, and youth programming are in scope?
- What footage/assets/rights, duration, formats, captions, languages, and distribution channels apply to the promo video?
- What must the logo system include: primary/secondary marks, lockups, monochrome, small-size, social, print, motion, sponsor co-branding?

## Minimum Discovery Prototype Tasks

Test the future concept with representative users and ask them to:

1. Find the correct participant registration route and state what happens after submission.
2. Determine whether they qualify for a named quartet or ensemble category.
3. Prepare and submit a contributing artist application without encountering an undisclosed requirement.
4. Request masterclass participation and find the notification date.
5. Find a specific event, its room, and a last-minute schedule change on a phone.

## Deferred Until Confirmed

Do not publish invented IHS 59 dates, host/location, artists, repertoire, prices, deadlines, eligibility, prizes, hotels, venue maps, sponsor tiers, contacts, or policies. Placeholder prototypes should label such content “To be confirmed,” not simulate plausible facts.


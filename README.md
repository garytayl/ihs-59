# IHS 59 Discovery Prototype

A focused visual prototype for the 59th International Horn Symposium, based on the precedent research in `docs/ihs-precedent-research.md` and the narrowed discovery scope.

## Included views

- Homepage with phase-based content and an event-week mobile concept
- Competition overview
- High School Quartet example detail page
- Apply & Perform overview
- Contributing Artist example application page

## Local development

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
```

## Content rules

The prototype intentionally does not invent IHS 59 dates, location, host, artists, prices, deadlines, competition rules, awards, or sponsors. Placeholder content is visibly labeled. Google Forms remain external endpoints and are represented by disabled handoff controls until organizer details exist.

## Key routes

- `/`
- `/competitions`
- `/competitions/quartet-high-school`
- `/apply`
- `/apply/contributing-artists`


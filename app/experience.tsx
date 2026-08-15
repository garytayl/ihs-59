"use client";

import { useEffect, useRef, useState } from "react";

export function SiteExperience() {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const pointerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.documentElement.classList.add("is-ready");
      const reducedTimer = window.setTimeout(() => {
        setProgress(100);
        setReady(true);
      }, 0);
      return () => window.clearTimeout(reducedTimer);
    }

    let value = 0;
    const timer = window.setInterval(() => {
      value += value < 70 ? 7 : 3;
      setProgress(Math.min(value, 100));
      if (value >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setReady(true);
          document.documentElement.classList.add("is-ready");
        }, 260);
      }
    }, 45);

    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll", `${height > 0 ? window.scrollY / height : 0}`);
      document.body.classList.toggle("scrolled", window.scrollY > 36);
    };
    const onPointer = (event: PointerEvent) => {
      if (!pointerRef.current) return;
      pointerRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    onScroll();
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <>
    <div className={`loader ${ready ? "loader-done" : ""}`} aria-hidden={ready}>
      <div className="loader-orbit"><span>IHS</span><strong>59</strong></div>
      <p>Gathering breath</p>
      <div className="loader-line"><i style={{ width: `${progress}%` }} /></div>
      <b>{String(progress).padStart(3, "0")}</b>
    </div>
    <div className="scroll-meter" aria-hidden="true" />
    <div className="pointer-halo" ref={pointerRef} aria-hidden="true" />
  </>;
}

const phases = [
  { id: "before", label: "Before", title: "Make the decision easy.", copy: "Identity, applications, deadlines, registration, artists, and travel planning move to the foreground.", action: "Applications & registration" },
  { id: "during", label: "During", title: "Put today in your hand.", copy: "The homepage transforms into a live field guide for schedule changes, venues, maps, and urgent information.", action: "Today’s schedule & updates" },
  { id: "after", label: "After", title: "Leave a durable record.", copy: "Results, recordings, the final program, acknowledgements, and the next symposium remain easy to find.", action: "Archive & highlights" },
];

export function PhaseSwitcher() {
  const [active, setActive] = useState(0);
  const phase = phases[active];
  return <div className="phase-module">
    <div className="phase-tabs" role="tablist" aria-label="Website phase">
      {phases.map((item, index) => <button key={item.id} role="tab" aria-selected={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span>{item.label}</button>)}
    </div>
    <div className="phase-stage" role="tabpanel">
      <div><p className="eyebrow light">{phase.label} the symposium</p><h3>{phase.title}</h3><p>{phase.copy}</p></div>
      <span className="phase-action">{phase.action}<b>↗</b></span>
      <div className={`phase-graphic phase-${phase.id}`}><i /><i /><i /><strong>{active + 1}</strong></div>
    </div>
  </div>;
}

export function MagneticLink({ href, children }: { href: string; children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reset = () => { if (ref.current) ref.current.style.transform = "translate3d(0,0,0)"; };
  const move = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.transform = `translate3d(${(event.clientX - rect.left - rect.width / 2) * .12}px, ${(event.clientY - rect.top - rect.height / 2) * .12}px, 0)`;
  };
  return <a ref={ref} href={href} className="magnetic" onPointerMove={move} onPointerLeave={reset}>{children}</a>;
}

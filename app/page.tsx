"use client";

import { useEffect, useRef, useState } from "react";

// ─── Palette (extracted directly from photos) ─────────────────────────────────
// ivory:    #f4f0e8   warmest near-white
// cream:    #ece6da   main light bg (warm cream)
// stone:    #e0d8cc   light stone (warm grey)
// dune:     #d4c8b0   medium sand-dune
// skyMist:  #cdd8de   pastel sky blue-grey (from beach horizon)
// skyLight: #dce8ee   lightest sky tint
// sand:     #c8b898   warm sand (from beach)
// mist:     #9aacb4   deeper sky/ocean mist
// earth:    #7a6858   warm earth
// deep:     #28201a   warm near-black (shadow tone, not pure black)
// mid:      #58483a   warm mid-brown
// bodyText: #504030   body text
// muteText: #887870   muted warm grey
// gold:     #a89070   muted warm gold accent
// rose:     #b88878   dusty rose

// ─── Image color grading ──────────────────────────────────────────────────────
// All images get: filter: sepia(0.08) saturate(0.82) brightness(1.01) contrast(0.94)
// This subtly mutes colours and ties photos to the warm sand/stone palette
const IMG_FILTER = "sepia(0.08) saturate(0.82) brightness(1.01) contrast(0.94)";

// ─── Fade-in ──────────────────────────────────────────────────────────────────
function useFadeIn(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "", from = "bottom" }: {
  children: React.ReactNode; delay?: number; className?: string; from?: "bottom" | "left" | "right";
}) {
  const { ref, visible } = useFadeIn();
  const translate = from === "left" ? "translateX(-20px)" : from === "right" ? "translateX(20px)" : "translateY(28px)";
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translate(0)" : translate,
      transition: `opacity 0.9s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.9s cubic-bezier(.16,1,.3,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

// ─── Kicker label ─────────────────────────────────────────────────────────────
function Kicker({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <p style={{ fontFamily: "var(--font-jost)", color: onDark ? "#a89070" : "#a89070" }}
      className="text-[10px] tracking-[0.3em] uppercase mb-5">
      {children}
    </p>
  );
}

// ─── Thin rule ────────────────────────────────────────────────────────────────
function Rule({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return <div className={`h-px ${className}`} style={{ background: onDark ? "#38301e" : "#c8baa8" }} />;
}

// ─── CTA Button ───────────────────────────────────────────────────────────────
function CTAButton({ children, light = false, large = false }: {
  children: React.ReactNode; light?: boolean; large?: boolean;
}) {
  return (
    <a href="#anmeldung"
      className={`inline-block border tracking-[0.18em] uppercase font-medium transition-all duration-300 hover:shadow-sm active:scale-[0.98] ${large ? "px-12 py-4 text-[11px]" : "px-8 py-3 text-[10px]"}`}
      style={light
        ? { borderColor: "#d4c8b0", color: "#d4c8b0" }
        : { borderColor: "#2e2e2e", color: "#2e2e2e" }
      }
      onMouseEnter={e => {
        if (!light) {
          (e.currentTarget as HTMLElement).style.background = "#2e2e2e";
          (e.currentTarget as HTMLElement).style.color = "#f4f0e8";
        }
      }}
      onMouseLeave={e => {
        if (!light) {
          (e.currentTarget as HTMLElement).style.background = "transparent";
          (e.currentTarget as HTMLElement).style.color = "#2e2e2e";
        }
      }}
      >
      <span style={{ fontFamily: "var(--font-jost)" }}>{children}</span>
    </a>
  );
}

// ─── Moon Logo ────────────────────────────────────────────────────────────────
function Logo({ light = false }: { light?: boolean }) {
  const col = light ? "#d4c8b0" : "#2e2e2e";
  return (
    <span style={{ fontFamily: "var(--font-cormorant)", color: col }}
      className="text-[1.7rem] font-medium tracking-wide select-none">
      Miia M
      <span className="inline-flex items-center gap-[2px] mx-[1px]" aria-hidden>
        {[0, 1].map(i => (
          <span key={i} className="inline-block align-middle" style={{
            width: "0.42em", height: "0.42em", borderRadius: "50%",
            border: `0.5px solid ${col}`,
            boxShadow: `inset -0.13em 0 0 0.025em ${col}`,
            background: "transparent",
            opacity: 0.85,
          }} />
        ))}
      </span>
      n
    </span>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-4" : "bg-transparent py-7"}`}
      style={scrolled ? { background: "rgba(236,230,218,0.96)", backdropFilter: "blur(6px)", borderBottom: "1px solid #c8baa8" } : {}}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        <Logo />
        <CTAButton>Jetzt starten</CTAButton>
      </div>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen grid md:grid-cols-2 overflow-hidden">
      {/* LEFT: text panel — warm cream, mirrors the beach sand in the photo */}
      <div className="relative flex flex-col justify-between px-8 sm:px-14 pt-36 pb-16"
        style={{ background: "#f5f4f2" }}>

        <div className="relative z-10">
          <Reveal delay={80}>
            <h1 style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
              className="text-6xl sm:text-7xl md:text-8xl font-bold italic leading-[1.0]">
              Psychologische<br />Astrologen<br />Coaching<br />Ausbildung
            </h1>
          </Reveal>
        </div>

        <div className="relative z-10">
          <Reveal delay={160}>
            <Rule className="max-w-xs mb-6" />
            <p style={{ fontFamily: "var(--font-jost)", color: "#555555" }}
              className="font-light leading-relaxed max-w-sm text-sm mb-4">
              Du kannst Astrologie verstehen, aber kannst du Menschen wirklich begleiten?
            </p>
            <p style={{ fontFamily: "var(--font-jost)", color: "#555555" }}
              className="font-light leading-relaxed max-w-sm text-sm mb-10">
              In dieser Ausbildung lernst du, wie du astrologisches Wissen mit Nervensystem,
              Emotionen und Coaching verbindest, sodass du Menschen nicht nur analysierst,
              sondern sie wirklich durch Prozesse führen kannst.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <CTAButton large>Jetzt Ausbildung starten</CTAButton>
              <p style={{ fontFamily: "var(--font-jost)", color: "#888888" }}
                className="text-xs pt-4 sm:pt-3.5 font-light tracking-wide">
                10 Module · 10 Monate · Online
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* RIGHT: hero photo — graded to match the cream/sand palette */}
      <div className="relative min-h-[60vh] md:min-h-screen">
        <img src="/hero.jpg" alt="Miia Moon"
          className="absolute inset-0 w-full h-full object-cover object-top" />
      </div>
    </section>
  );
}

// ─── PAIN ─────────────────────────────────────────────────────────────────────
function Pain() {
  const points = [
    "Du verstehst astrologisch schon viel, aber dir fehlt ein klarer roter Faden, damit du dich wirklich sicher fühlst in deiner Deutung.",
    "Du hast so viel gelernt, aber wenn es darum geht, Menschen zu begleiten, kommen Zweifel hoch und du hältst dich zurück.",
    "Du spürst, dass mehr in dir steckt, aber du gehst nicht wirklich los damit.",
    "Du verstehst vieles im Kopf, aber dein eigenes Leben fühlt sich noch nicht danach an.",
    "Du willst Menschen wirklich helfen und begleiten und nicht nur analysieren.",
  ];

  return (
    <section className="py-24 md:py-36 px-6 sm:px-10"
      style={{ background: "#f0efed" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
            className="text-4xl sm:text-5xl font-bold italic leading-tight mb-14">
            Vielleicht erkennst du dich darin?
          </h2>
        </Reveal>

        <div className="space-y-4">
          {points.map((p, i) => (
            <Reveal key={i} delay={i * 45}>
              <div className="flex gap-4 items-start px-6 py-5"
                style={{ background: "#f7f6f4", borderLeft: "2px solid #c8baa8" }}>
                <div className="shrink-0 w-1.5 h-1.5 rounded-full mt-2" style={{ background: "#a89070" }} />
                <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                  className="leading-relaxed font-light text-[15px]">
                  {p}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TRANSFORMATION ───────────────────────────────────────────────────────────
function Transformation() {
  const points = [
    "Horoskope klar, tief und strukturiert deuten.",
    "Menschen sicher begleiten, statt nur Wissen weiterzugeben.",
    "Bewusster mit inneren Blockaden umgehen und neue Wege eröffnen.",
    "Sichtbar werden mit deinem Soul Business und authentisch deine Stimme teilen.",
  ];

  return (
    <section className="py-24 md:py-36 px-6 sm:px-10"
      style={{ background: "#eaecee" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <Kicker>Was möglich wird</Kicker>
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
              className="text-4xl sm:text-5xl font-bold italic leading-tight">
              Stell dir vor,<br />
              <em className="not-italic font-light">du kannst…</em>
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-4">
          {points.map((p, i) => (
            <Reveal key={i} delay={i * 60} from={i % 2 === 0 ? "left" : "right"}>
              <div className="px-7 py-6 flex gap-4 items-start"
                style={{ background: "#f5f4f2" }}>
                <div className="shrink-0 w-1.5 h-1.5 rounded-full mt-2" style={{ background: "#a89070" }} />
                <p style={{ fontFamily: "var(--font-jost)", color: "#2e2e2e" }}
                  className="font-light leading-snug text-[15px]">
                  {p}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <div className="mt-16">
            <CTAButton large>Ich will das lernen</CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── WHY DIFFERENT ────────────────────────────────────────────────────────────
function WhyDifferent() {
  return (
    <section className="py-24 md:py-36 px-6 sm:px-10"
      style={{ background: "#f5f4f2" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
          <Reveal from="left">
            <div className="md:sticky md:top-32">
              <Kicker>Der Unterschied</Kicker>
              <h2 style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
                className="text-4xl sm:text-5xl font-bold italic leading-tight">
                Warum diese<br />
                <span className="not-italic font-light">Ausbildung<br />anders ist</span>
              </h2>
              <div className="w-8 h-px mt-6" style={{ background: "#a89070" }} />
            </div>
          </Reveal>

          <Reveal from="right" delay={100}>
            <div className="space-y-6 pt-4 md:pt-14">
              {[
                "Die meisten Ausbildungen bringen dir bei, Dinge zu verstehen.",
                "Aber Verstehen allein verändert noch nichts.",
                "Viele Menschen wissen unglaublich viel über sich und bleiben trotzdem an denselben Punkten hängen.",
                "Hier geht es nicht nur um Wissen.",
                "Du lernst, wie du Astrologie mit emotionaler und körperlicher Wahrnehmung verbindest und wie du Menschen in ihren Prozessen wirklich begleiten kannst.",
                "Es geht nicht nur darum, Zusammenhänge zu erkennen, sondern darum, wie daraus echte Veränderung entstehen kann.",
              ].map((text, i) => (
                <Reveal key={i} delay={i * 60}>
                  <p style={{ fontFamily: "var(--font-jost)", color: i === 0 || i === 3 ? "#2e2e2e" : "#555555",
                    fontWeight: i === 0 || i === 3 ? 500 : 300 }}
                    className={`leading-relaxed text-[15px] ${i === 1 || i === 3 ? "text-base" : ""}`}>
                    {text}
                  </p>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── BRIDGE: sky mist → dark ──────────────────────────────────────────────────
function BridgeToDark() {
  return (
    <div style={{ height: 120, background: "linear-gradient(to bottom, #f5f4f2, #28201a)" }} />
  );
}

// ─── BRIDGE: dark → stone ──────────────────────────────────────────────────────
function BridgeToLight() {
  return (
    <div style={{ height: 120, background: "linear-gradient(to bottom, #28201a, #e0d8cc)" }} />
  );
}

// ─── OFFER ────────────────────────────────────────────────────────────────────
function Offer() {
  return (
    <section className="relative overflow-hidden" id="ausbildung">
      <div className="grid md:grid-cols-2">
        {/* Dark panel */}
        <div className="px-8 sm:px-14 py-24 md:py-36 flex flex-col justify-center"
          style={{ background: "#28201a" }}>
          <Reveal from="left">
            <Kicker onDark>Das Angebot</Kicker>
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#f4f0e8" }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold italic leading-tight mb-8">
              Ausbildung in<br />
              <span className="not-italic font-light" style={{ color: "#c4b090" }}>
                Psychologischer<br />Astrologie & Coaching
              </span>
            </h2>
            <div className="h-px max-w-[3rem] mb-8" style={{ background: "#a89070" }} />
            <p style={{ fontFamily: "var(--font-jost)", color: "#9a8c7c" }}
              className="font-light text-sm leading-loose tracking-wide mb-10">
              10 Monate · 10 Module · Online<br />
              Monatliche Live-Calls · Live-Samstage
            </p>
            <CTAButton light large>Jetzt starten</CTAButton>
          </Reveal>
        </div>

        {/* Sand panel — matches beach sand in photos */}
        <div className="px-8 sm:px-14 py-24 md:py-36 flex flex-col justify-center"
          style={{ background: "linear-gradient(135deg, #d8cbb4, #e0d8cc)" }}>
          <Reveal from="right">
            <p style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
              className="text-xl font-semibold italic mb-4">
              Das Herzstück sind die Live Calls.
            </p>
            <p style={{ fontFamily: "var(--font-jost)", color: "#555555" }}
              className="font-light text-[15px] leading-relaxed mb-8">
              Ein Samstag im Monat, an dem du lernst, wie du das Gelernte in der Praxis anwendest.
            </p>
            <div className="space-y-5">
              {[
                "Du lernst, Horoskope tiefer zu verstehen und einzuordnen.",
                "Du arbeitest mit deinem eigenen Chart und beginnst, es wirklich zu integrieren.",
                "Du bekommst Raum, erste Begleitungen zu üben und Sicherheit in deiner Rolle zu entwickeln.",
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span className="w-4 h-px mt-2.5 shrink-0" style={{ background: "#a89070" }} />
                  <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                    className="font-light text-[15px] leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── METHOD ───────────────────────────────────────────────────────────────────
function Method() {
  const pillars = [
    { icon: "☽", label: "Psychologische\nAstrologie" },
    { icon: "◯", label: "Nervensystem-\narbeit" },
    { icon: "◇", label: "Coaching" },
    { icon: "✦", label: "Verkörperte\nUmsetzung" },
  ];

  return (
    <section className="overflow-hidden"
      style={{ background: "linear-gradient(to bottom, #e8e4da, #ece6da)" }}>
      <div className="grid md:grid-cols-2">

        {/* LEFT: photo — graded to match warm stone/sand palette */}
        <Reveal from="left">
          <div className="relative aspect-[3/4] md:aspect-auto md:h-full min-h-[500px]">
            <img src="/method.jpg" alt="Miia Moon"
              className="absolute inset-0 w-full h-full object-cover object-top" />
          </div>
        </Reveal>

        {/* RIGHT: content */}
        <div className="px-8 sm:px-14 py-24 md:py-36 flex flex-col justify-center">
          <Reveal from="right">
            <Kicker>Der Ansatz</Kicker>
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
              className="text-4xl sm:text-5xl font-bold italic leading-tight mb-10">
              Astrologie trifft<br />
              <span className="not-italic font-light">Nervensystem &<br />echte Umsetzung</span>
            </h2>
          </Reveal>

          <div className="space-y-6 mb-12">
            {[
              "Du lernst bewusster mit Angst, Selbstzweifeln und inneren Mustern umzugehen, anstatt nur Wissen anzusammeln.",
              "Du begleitest Menschen durch echte Prozesse, die mehr Ergebnisse und Verkörperung ermöglichen.",
              "Astrologie wird nicht nur bewusst machend, sondern praktisch, regulierend und umsetzbar.",
            ].map((text, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="flex gap-5 items-start">
                  <div className="shrink-0 w-4 h-px mt-3" style={{ background: "#a89070" }} />
                  <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                    className="font-light leading-relaxed text-[15px]">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8"
              style={{ borderTop: "1px solid #c8baa8" }}>
              {pillars.map((p, i) => (
                <div key={i} className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ background: "#28201a" }}>
                    <span className="text-base" style={{ color: "#c4b090" }}>{p.icon}</span>
                  </div>
                  <p style={{ fontFamily: "var(--font-jost)", color: "#7a6858" }}
                    className="text-[10px] leading-snug font-light tracking-wide whitespace-pre-line">
                    {p.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── MODULES ──────────────────────────────────────────────────────────────────
function Modules() {
  const modules = [
    { num: "01", title: "Psychologische Astrologie wirklich verstehen", sub: "Klare Deutung von Geburtshoroskopen" },
    { num: "02", title: "Emotionen & Identität verkörpern", sub: "Dein inneres System verstehen" },
    { num: "03", title: "Kommunikation & Sichtbarkeit", sub: "Deine Stimme finden & dich zeigen" },
    { num: "04", title: "Selbstwert, Geld & Beziehungen", sub: "Muster erkennen & verändern" },
    { num: "05", title: "Ängste & Intuition", sub: "Sicherheit im Unbekannten entwickeln" },
    { num: "06", title: "Blockaden lösen", sub: "Dein inneres Drehbuch verändern" },
    { num: "07", title: "Wachstum & Ausrichtung", sub: "Vertrauen & Richtung finden" },
    { num: "08", title: "Transite & Lebensphasen", sub: "Deine Lebensphasen verstehen" },
    { num: "09", title: "Praxis: Readings & Coaching", sub: "Echte Begleitung von Klienten lernen" },
    { num: "10", title: "Dein Soul Business", sub: "Sichtbar werden & losgehen" },
  ];

  return (
    <section className="py-24 md:py-36 px-6 sm:px-10" id="module"
      style={{ background: "#28201a" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-end justify-between mb-14 pb-8"
            style={{ borderBottom: "1px solid #38301e" }}>
            <div>
              <Kicker onDark>Curriculum</Kicker>
              <h2 style={{ fontFamily: "var(--font-playfair)", color: "#ece6da" }}
                className="text-4xl sm:text-5xl font-bold italic leading-tight">
                Die<br />
                <span className="not-italic font-light" style={{ color: "#c4b090" }}>10 Module</span>
              </h2>
            </div>
            <span style={{ fontFamily: "var(--font-playfair)", color: "rgba(244,240,232,0.04)" }}
              className="text-[6rem] font-bold italic leading-none select-none hidden sm:block">
              10
            </span>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-16">
          <div>
            {modules.slice(0, 5).map((mod, i) => (
              <Reveal key={i} delay={i * 40} from="left">
                <div className="flex gap-5 items-start py-5"
                  style={{ borderBottom: "1px solid #38301e" }}>
                  <span style={{ fontFamily: "var(--font-playfair)", color: "#a89070" }}
                    className="shrink-0 text-xs font-light italic pt-1 w-7">
                    {mod.num}
                  </span>
                  <div>
                    <p style={{ fontFamily: "var(--font-jost)", color: "#e0d8cc" }}
                      className="font-medium text-sm">
                      {mod.title}
                    </p>
                    <p style={{ fontFamily: "var(--font-jost)", color: "#7a6858" }}
                      className="font-light text-xs mt-0.5">
                      {mod.sub}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div>
            {modules.slice(5).map((mod, i) => (
              <Reveal key={i + 5} delay={(i + 5) * 40} from="right">
                <div className="flex gap-5 items-start py-5"
                  style={{ borderBottom: "1px solid #38301e" }}>
                  <span style={{ fontFamily: "var(--font-playfair)", color: "#a89070" }}
                    className="shrink-0 text-xs font-light italic pt-1 w-7">
                    {mod.num}
                  </span>
                  <div>
                    <p style={{ fontFamily: "var(--font-jost)", color: "#e0d8cc" }}
                      className="font-medium text-sm">
                      {mod.title}
                    </p>
                    <p style={{ fontFamily: "var(--font-jost)", color: "#7a6858" }}
                      className="font-light text-xs mt-0.5">
                      {mod.sub}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── BUSINESS ─────────────────────────────────────────────────────────────────
function Business() {
  const items = [
    "Du bringst dein Wissen so auf den Punkt, dass Menschen sofort verstehen, was du anbietest und warum sie zu dir kommen sollten.",
    "Du entwickelst eine Personal Brand, die sich stimmig anfühlt.",
    "Du wirst sichtbarer mit dem, was du kannst.",
    "Du strukturierst deine Angebote klarer.",
    "Du verstehst Verkauf und Sichtbarkeit nicht nur strategisch, sondern auch nervensystemisch.",
    "Du lernst, das, was du in Menschen siehst, so in Worte zu fassen, dass sie sich wirklich erkannt fühlen.",
  ];

  return (
    <section className="py-24 md:py-36 px-6 sm:px-10"
      style={{ background: "#f0efed" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <Reveal from="left">
            <Kicker>Soul Business</Kicker>
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
              className="text-4xl sm:text-5xl font-bold italic leading-tight">
              Echte<br />
              <span className="not-italic font-light">Umsetzung.</span>
            </h2>
            <div className="w-8 h-px mt-6" style={{ background: "#a89070" }} />
          </Reveal>

          <Reveal from="right" delay={100}>
            <div className="pt-4 md:pt-14">
              {items.map((item, i) => (
                <div key={i} className="flex gap-4 items-center py-4"
                  style={{ borderBottom: "1px solid #c8baa8" }}>
                  <span className="w-3 h-px shrink-0" style={{ background: "#a89070" }} />
                  <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                    className="font-light text-[15px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── STORY ────────────────────────────────────────────────────────────────────
function Story() {
  return (
    <section className="py-24 md:py-36 px-6 sm:px-10"
      style={{ background: "#f0efed" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* LEFT: photo — graded to stone/earth tones */}
          <Reveal from="left">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <img src="/story.jpg" alt="Miia Moon"
                className="absolute inset-0 w-full h-full object-cover object-center" />
            </div>
          </Reveal>

          {/* RIGHT: text */}
          <Reveal from="right" delay={100}>
            <div className="space-y-8">
              <div>
                <Kicker>Über Miia</Kicker>
                <blockquote style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
                  className="text-2xl sm:text-3xl font-light italic leading-snug mb-6">
                  „Ein Raum, in dem Astrologie nicht bei Erkenntnis aufhört, sondern dort beginnt, wo echte Veränderung möglich wird."
                </blockquote>
                <div className="w-10 h-px" style={{ background: "#a89070" }} />
              </div>

              <div className="space-y-4">
                <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                  className="font-light leading-relaxed text-[15px]">
                  Ich habe selbst über Jahre viele Ausbildungen gemacht und lange nur verstanden, indem ich eine Ausbildung nach der nächsten gemacht habe, ohne dass sich wirklich etwas verändert hat.
                </p>
                <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                  className="font-light leading-relaxed text-[15px]">
                  Ich habe mich zurückgehalten, gezweifelt und gemerkt, wie frustrierend es ist, wenn Wissen allein nicht reicht.
                </p>
                <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                  className="font-light leading-relaxed text-[15px]">
                  Erst als ich angefangen habe, Astrologie mit Nervensystem, Emotionen und echter Begleitung zu verbinden, habe ich Ergebnisse in meinem Leben gesehen.
                </p>
                <p style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
                  className="text-base font-semibold italic leading-snug">
                  <span style={{ borderLeft: "2px solid #a89070", paddingLeft: "1rem", display: "block" }}>
                    Heute verbinde ich genau das, damit aus Wissen echte Umsetzung & Verkörperung entstehen kann.
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
function Testimonials() {
  const quotes = [
    { text: "Ich habe mich noch nie so verstanden gefühlt." },
    { text: "Deine Readings gehen tiefer als alles, was ich bisher erlebt habe." },
    { text: "Ich hatte so viele Aha-Momente, das hat wirklich etwas in mir verändert." },
  ];

  return (
    // Sky mist background — pastel blue-grey from beach horizon photos
    <section className="py-24 md:py-36 px-6 sm:px-10"
      style={{ background: "#e8edf0" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Kicker>Was meine Arbeit bei anderen bewegt</Kicker>
          <div className="w-8 h-px mb-16" style={{ background: "#a89070" }} />
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-12 mt-4">
          {quotes.map((q, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="flex flex-col gap-6 pt-10" style={{ borderTop: "1px solid #8a9ea8" }}>
                <span style={{ fontFamily: "var(--font-playfair)", color: "#a89070" }}
                  className="block text-6xl font-light leading-none italic">
                  "
                </span>
                <p style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
                  className="text-lg font-light italic leading-relaxed">
                  {q.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── LEAD MAGNET ──────────────────────────────────────────────────────────────
const RESOURCE_NAME = "Free Starter Guide";

function LeadMagnet() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("Something went wrong. Please try again.");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const inputStyle: React.CSSProperties = {
    fontFamily: "var(--font-jost)",
    background: "transparent",
    border: "1px solid #3e3020",
    color: "#f4f0e8",
    padding: "14px 20px",
    fontSize: "13px",
    fontWeight: 300,
    letterSpacing: "0.04em",
    outline: "none",
    width: "100%",
  };

  return (
    <section className="py-24 md:py-36 px-6 sm:px-10" id="guide"
      style={{ background: "#28201a" }}>
      <div className="max-w-xl mx-auto text-center">
        <Reveal>
          <Kicker onDark>Kostenloser Guide</Kicker>
          <h2 style={{ fontFamily: "var(--font-playfair)", color: "#f4f0e8" }}
            className="text-3xl sm:text-4xl font-bold italic leading-tight mb-6">
            Werde magnetisch für das Leben,{" "}
            <span className="not-italic font-light" style={{ color: "#c4b090" }}>
              das du dir wünschst.
            </span>
          </h2>
          <div className="h-px max-w-[3rem] mx-auto mb-8" style={{ background: "#a89070" }} />
          <p style={{ fontFamily: "var(--font-jost)", color: "#9a8c7c" }}
            className="font-light text-sm leading-loose mb-12">
            Dieser Guide zeigt dir, wie deine Big 3 deine Ausstrahlung, Anziehung und Manifestationskraft
            beeinflussen. Du lernst, wie du aus Druck, Zweifel und Selbstsabotage aussteigst und in eine
            Energie kommst, die Dinge wirklich zu dir zieht.
          </p>
        </Reveal>

        <Reveal delay={150}>
          {status === "success" ? (
            <div className="py-10" style={{ border: "1px solid #3e3020" }}>
              <p style={{ fontFamily: "var(--font-playfair)", color: "#c4b090" }}
                className="text-lg font-light italic leading-snug">
                Check your inbox!<br />
                <span style={{ color: "#9a8c7c" }} className="text-base">
                  Your {RESOURCE_NAME} is on its way.
                </span>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Vorname"
                required
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                style={inputStyle}
              />
              <input
                type="email"
                placeholder="E-Mail"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={inputStyle}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full border tracking-[0.18em] uppercase font-medium transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-3 py-4 text-[10px]"
                style={{
                  fontFamily: "var(--font-jost)",
                  borderColor: "#d4c8b0",
                  color: "#d4c8b0",
                  marginTop: "4px",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(212,200,176,0.1)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                {status === "loading" ? (
                  <span className="w-4 h-4 border border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  `Get My Free ${RESOURCE_NAME}`
                )}
              </button>

              {status === "error" && (
                <p style={{ fontFamily: "var(--font-jost)", color: "#b88878" }}
                  className="text-xs font-light mt-1">
                  {errorMsg}
                </p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

// ─── PRICING ──────────────────────────────────────────────────────────────────
function Pricing() {
  return (
    <section className="py-24 md:py-36 px-6 sm:px-10" id="anmeldung"
      style={{ background: "linear-gradient(to bottom, #e8edf0, #f5f4f2)" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Kicker>Investment</Kicker>
          <h2 style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
            className="text-4xl sm:text-5xl font-bold italic leading-tight mb-4">
            Deine Investition
          </h2>
          <Rule className="max-w-xs mb-10" />
          <div className="max-w-xl mb-14 space-y-2">
            <p style={{ fontFamily: "var(--font-jost)", color: "#555555" }}
              className="font-light leading-relaxed text-[15px]">
              Diese Ausbildung ist für dich, wenn du nicht einfach nur noch mehr lernen willst.
            </p>
            <p style={{ fontFamily: "var(--font-jost)", color: "#555555" }}
              className="font-light leading-relaxed text-[15px]">
              Sondern wenn du spürst, dass dein Wissen Tiefe hat, aber noch keine klare Form.
            </p>
            <p style={{ fontFamily: "var(--font-jost)", color: "#555555" }}
              className="font-light leading-relaxed text-[15px]">
              Und wenn du bereit bist, dich selbst in diesem Prozess mitzunehmen und wirklich loszugehen.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 items-start">
          <Reveal from="left">
            <div className="p-10 sm:p-14" style={{ background: "#28201a" }}>
              <p style={{ fontFamily: "var(--font-jost)", color: "#a89070" }}
                className="text-[10px] tracking-[0.25em] uppercase mb-8">
                Einstieg noch möglich
              </p>
              <span style={{ fontFamily: "var(--font-playfair)", color: "#f4f0e8" }}
                className="block text-6xl sm:text-7xl font-light mb-2">
                2.250 €
              </span>
              <p style={{ fontFamily: "var(--font-jost)", color: "#7a6858" }}
                className="text-sm font-light mb-10">
                Einmalzahlung
              </p>
              <CTAButton light large>Jetzt Ausbildung starten</CTAButton>
              <p style={{ fontFamily: "var(--font-jost)", color: "#8a7868" }}
                className="mt-5 text-[11px] font-light">
                Lebenslanger Zugriff · Alle Calls aufgezeichnet
              </p>
            </div>
          </Reveal>

          <Reveal from="right" delay={100}>
            <div className="space-y-4">
              {[
                { label: "3 Raten", price: "3 × 784 €" },
                { label: "6 Raten", price: "6 × 408 €" },
              ].map((opt, i) => (
                <div key={i} className="p-7" style={{ border: "1px solid #c8baa8" }}>
                  <p style={{ fontFamily: "var(--font-jost)", color: "#a89070" }}
                    className="text-[10px] tracking-[0.25em] uppercase mb-2">
                    {opt.label}
                  </p>
                  <p style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
                    className="text-2xl font-light">
                    {opt.price}
                  </p>
                </div>
              ))}

              <div className="pt-4 space-y-2">
                {["Lebenslanger Zugriff", "Alle Live-Calls aufgezeichnet", "Einstieg aktuell noch möglich"].map((feat, i) => (
                  <div key={i} className="flex gap-3 items-center">
                    <div className="w-3 h-px shrink-0" style={{ background: "#a89070" }} />
                    <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                      className="text-[13px] font-light">
                      {feat}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <p style={{ fontFamily: "var(--font-jost)", color: "#9a9080" }}
            className="text-[11px] font-light leading-relaxed mt-14 max-w-xl">
            Hinweis: Diese Ausbildung dient der persönlichen und beruflichen Weiterbildung. Sie ersetzt keine medizinische oder psychotherapeutische Behandlung und es werden keine Heilversprechen gegeben.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const items = [
    { q: "Brauche ich Vorkenntnisse?", a: "Nein. Die Ausbildung ist so aufgebaut, dass du ohne Vorkenntnisse einsteigen kannst. Wissen wird von Grund auf vermittelt, immer verbunden mit Praxis und innerer Arbeit." },
    { q: "Wie lange habe ich Zugriff?", a: "Du hast lebenslangen Zugriff auf alle Materialien und Aufzeichnungen." },
    { q: "Was ist mit den Live Calls?", a: "Alle Live-Calls und Live-Samstage werden aufgezeichnet und stehen dir dauerhaft zur Verfügung." },
    { q: "Kann ich noch einsteigen?", a: "Ja, aktuell ist ein Einstieg noch möglich. Wir sind in den ersten Modulen und du wirst sanft eingeführt." },
  ];

  return (
    <section className="py-24 md:py-36 px-6 sm:px-10"
      style={{ background: "#f0efed" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16">
          <Reveal from="left">
            <Kicker>Häufige Fragen</Kicker>
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#2e2e2e" }}
              className="text-4xl font-bold italic">
              FAQ
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div>
              {items.map((item, i) => (
                <div key={i} style={{ borderBottom: "1px solid #c8baa8" }}>
                  <button onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex justify-between items-center py-6 text-left cursor-pointer">
                    <span style={{ fontFamily: "var(--font-jost)", color: "#2e2e2e" }}
                      className="font-medium text-sm pr-8">
                      {item.q}
                    </span>
                    <span style={{ fontFamily: "var(--font-playfair)", color: "#a89070" }}
                      className="shrink-0 text-xl font-light">
                      {open === i ? "−" : "+"}
                    </span>
                  </button>
                  {open === i && (
                    <p style={{ fontFamily: "var(--font-jost)", color: "#444444" }}
                      className="pb-6 font-light leading-relaxed text-sm">
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── FINAL CTA ────────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-end">
      {/* Full-bleed beach photo — graded to match the cool sky/sand palette */}
      <img src="/cta.jpg" alt=""
        className="absolute inset-0 w-full h-full object-cover object-center" />
      {/* Bottom dark gradient for text legibility */}
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(30,28,26,0.88) 0%, rgba(30,28,26,0.30) 50%, rgba(30,28,26,0.0) 100%)" }} />

      <div className="relative z-10 w-full px-8 sm:px-14 pb-20 md:pb-28">
        <Reveal>
          <Kicker onDark>Dein nächster Schritt</Kicker>
          <h2 style={{ fontFamily: "var(--font-playfair)", color: "#f4f0e8" }}
            className="text-4xl sm:text-5xl md:text-6xl font-light italic leading-tight mb-4 max-w-2xl">
            Du musst nicht länger warten.
          </h2>
          <p style={{ fontFamily: "var(--font-jost)", color: "#c4b498" }}
            className="font-light text-sm leading-relaxed max-w-lg mb-10">
            Wenn du beim Lesen gemerkt hast, dass dich das hier trifft, dann ist das kein Zufall.<br />
            Du kannst weiter Wissen sammeln oder anfangen, es wirklich zu leben.
          </p>
          <CTAButton light large>Jetzt starten</CTAButton>
          <p style={{ fontFamily: "var(--font-jost)", color: "#7a7060" }}
            className="mt-5 text-[11px] font-light tracking-wide">
            10 Module · 10 Monate · Lebenslanger Zugriff
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-8 px-6"
      style={{ background: "#28201a", borderTop: "1px solid #38301e" }}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Logo light />
        <p style={{ fontFamily: "var(--font-jost)", color: "#9a8c7c" }}
          className="text-[11px] tracking-widest uppercase">
          © 2026 Miia Moon
        </p>
      </div>
    </footer>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pain />
        <Transformation />
        <WhyDifferent />
        <BridgeToDark />
        <Offer />
        <Method />
        <Modules />
        <BridgeToLight />
        <Business />
        <Story />
        <Testimonials />
        <Pricing />
        <LeadMagnet />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

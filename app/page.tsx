"use client";

import { useEffect, useRef, useState } from "react";

// ─── Design Tokens ───────────────────────────────────────────────────────────
const C = {
  bg:       "#FAFAF8",
  cream:    "#F5F3EF",
  sand:     "#EBE7E0",
  taupe:    "#B8AFA6",
  muted:    "#8A837B",
  dark:     "#2C2825",
  medium:   "#6B645D",
  light:    "#9E978F",
  lavender: "#B8A9C9",
  lavLight: "#E8E2F0",
  lavSoft:  "#D4CCE0",
  white:    "#FFFFFF",
};

// ─── Fade-in ─────────────────────────────────────────────────────────────────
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
  const translate = from === "left" ? "translateX(-20px)" : from === "right" ? "translateX(20px)" : "translateY(24px)";
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translate(0)" : translate,
      transition: `opacity 0.8s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.8s cubic-bezier(.16,1,.3,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

// ─── Kicker ──────────────────────────────────────────────────────────────────
function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p style={{ fontFamily: "var(--font-body)", color: light ? C.lavSoft : C.lavender, fontWeight: 500 }}
      className="text-[11px] tracking-[0.25em] uppercase mb-5">
      {children}
    </p>
  );
}

// ─── CTA Button → Instagram DM ──────────────────────────────────────────────
const INSTAGRAM_URL = "https://www.instagram.com/miiamoon__/";

function CTAButton({ children, variant = "dark", large = false }: {
  children: React.ReactNode; variant?: "dark" | "light" | "lavender"; large?: boolean;
}) {
  const base = `inline-block tracking-[0.14em] uppercase font-medium transition-all duration-300 active:scale-[0.98] ${large ? "px-12 py-[18px] text-[11px]" : "px-9 py-[14px] text-[10px]"}`;

  const styles: Record<string, React.CSSProperties> = {
    dark: { background: C.dark, color: C.bg, border: "none" },
    light: { background: "transparent", color: C.bg, border: `1px solid rgba(255,255,255,0.25)` },
    lavender: { background: C.lavender, color: C.white, border: "none" },
  };

  return (
    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
      className={base}
      style={{ fontFamily: "var(--font-body)", borderRadius: "0", ...styles[variant] }}
      onMouseEnter={e => {
        if (variant === "dark") {
          (e.currentTarget as HTMLElement).style.background = "#3E3835";
        } else if (variant === "lavender") {
          (e.currentTarget as HTMLElement).style.background = "#A698B8";
        } else {
          (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)";
        }
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background = styles[variant].background as string;
      }}
    >
      {children}
    </a>
  );
}

// ─── Logo ────────────────────────────────────────────────────────────────────
function Logo({ light = false }: { light?: boolean }) {
  const col = light ? "rgba(255,255,255,0.8)" : C.dark;
  return (
    <span style={{ fontFamily: "var(--font-heading)", color: col }}
      className="text-[1.6rem] font-normal tracking-wide select-none">
      Miia M
      <span className="inline-flex items-center gap-[2px] mx-[1px]" aria-hidden>
        {[0, 1].map(i => (
          <span key={i} className="inline-block align-middle" style={{
            width: "0.38em", height: "0.38em", borderRadius: "50%",
            border: `0.5px solid ${col}`,
            boxShadow: `inset -0.12em 0 0 0.02em ${col}`,
            background: "transparent",
            opacity: 0.8,
          }} />
        ))}
      </span>
      n
    </span>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "bg-transparent py-6"}`}
      style={scrolled ? { background: "rgba(250,250,248,0.95)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.sand}` } : {}}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        <Logo />
        <CTAButton>Schreib mir auf Instagram</CTAButton>
      </div>
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen grid md:grid-cols-2 overflow-hidden">
      {/* LEFT */}
      <div className="relative flex flex-col justify-between px-8 sm:px-16 lg:px-20 pt-40 pb-20"
        style={{ background: C.cream }}>

        <div className="relative z-10">
          <Reveal delay={80}>
            <p style={{ fontFamily: "var(--font-heading)", color: C.lavender, fontWeight: 600, whiteSpace: "nowrap" }}
              className="text-[1rem] sm:text-[1.2rem] md:text-[1.4rem] tracking-wide mb-10">
              Psychologische Astrologen Coaching Ausbildung
            </p>
            <h1 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.8rem] sm:text-[3.5rem] md:text-[4rem] lg:text-[4.5rem] leading-[1.08] mb-8">
              Werde sichtbar<br />
              für das, wofür du{" "}
              <em className="italic" style={{ color: C.lavender }}>wirklich hier bist.</em>
            </h1>
          </Reveal>
        </div>

        <div className="relative z-10">
          <Reveal delay={160}>
            <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
              className="font-light leading-[1.8] max-w-md text-[15px] mb-12">
              Eine Ausbildung in psychologischer Astrologie, Coaching und
              Nervensystemarbeit für Frauen, die Menschen begleiten,
              Ergebnisse erzielen und ihr Soul Business aufbauen wollen.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <CTAButton large>Schreib AUSBILDUNG auf Instagram</CTAButton>
            <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
              className="text-[11px] mt-5 font-light tracking-wide">
              10 Module &middot; 10 Monate &middot; Online &middot; Ausbildungsstart 22. August 2026
            </p>
          </Reveal>
        </div>
      </div>

      {/* RIGHT: hero photo */}
      <div className="relative min-h-[60vh] md:min-h-screen">
        <img src="/hero.jpg" alt="Miia Moon, Psychologische Astrologie Coaching Ausbildung"
          className="absolute inset-0 w-full h-full object-cover object-top" />
      </div>
    </section>
  );
}

// ─── RECOGNITION ─────────────────────────────────────────────────────────────
function Recognition() {
  const points = [
    "Du passt dich ständig an und stellst dich selbst hinten an.",
    "Du hältst dich zurück, obwohl du weißt, dass mehr in dir steckt.",
    "Du zweifelst an dir, sobald es darum geht, dich zu zeigen.",
    "Du willst Menschen helfen, aber weißt nicht, wie du das professionell umsetzt.",
    "Du sammelst Wissen, aber setzt es nicht um.",
    "Du spürst, dass du für mehr gemacht bist.",
  ];

  return (
    <section className="py-28 md:py-40 px-6 sm:px-10"
      style={{ background: C.bg }}>
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <Kicker>Erkennst du dich?</Kicker>
          <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
            className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12] mb-16">
            Vielleicht spürst du<br />
            schon länger, dass{" "}
            <em className="italic" style={{ color: C.lavender }}>mehr in dir steckt.</em>
          </h2>
        </Reveal>

        <div className="space-y-3">
          {points.map((p, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="flex gap-5 items-center py-5 px-6"
                style={{ background: C.cream, borderRadius: 0 }}>
                <div className="shrink-0 w-[6px] h-[6px] rounded-full" style={{ background: C.lavender }} />
                <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                  className="font-light text-[15px]">
                  {p}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={350}>
          <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
            className="text-xl sm:text-2xl italic leading-relaxed mt-16">
            Dann ist mit dir nichts falsch.{" "}
            <span style={{ color: C.lavender }}>Du hast nur nie gelernt, wie dein Nervensystem, deine Muster und deine Energie tatsächlich zusammenwirken.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── TRANSFORMATION: Before / After ─────────────────────────────────────────
function TransformationSplit() {
  const before = [
    "Ständiges Zweifeln an dir selbst",
    "Angst, sichtbar zu werden",
    "Sich anpassen, um zu gefallen",
    "Wissen sammeln, aber nicht umsetzen",
    "Sich zurückhalten mit der eigenen Stimme",
    "Nicht wissen, wie man andere begleitet",
  ];

  const after = [
    "Vertrauen in die eigene Stimme und Intuition",
    "Sichtbar werden mit dem, was du kannst",
    "Menschen sicher und tief begleiten",
    "Dein Soul Business aufbauen",
    "Deine Personal Brand leben",
    "Deine Vision verwirklichen",
  ];

  return (
    <section className="py-28 md:py-40 px-6 sm:px-10"
      style={{ background: C.cream }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-20">
            <Kicker>Die Transformation</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12]">
              Das verändert sich.
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {/* BEFORE */}
          <Reveal from="left">
            <div className="p-10 sm:p-12 h-full" style={{ background: C.bg }}>
              <p style={{ fontFamily: "var(--font-body)", color: C.taupe, fontWeight: 500 }}
                className="text-[10px] tracking-[0.3em] uppercase mb-10">
                Vor der Ausbildung
              </p>
              <div className="space-y-5">
                {before.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <span className="shrink-0 mt-[7px] w-[5px] h-[1px]" style={{ background: C.taupe }} />
                    <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                      className="font-light text-[14px] leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* AFTER */}
          <Reveal from="right" delay={100}>
            <div className="p-10 sm:p-12 h-full" style={{ background: C.dark }}>
              <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 500 }}
                className="text-[10px] tracking-[0.3em] uppercase mb-10">
                Nach der Ausbildung
              </p>
              <div className="space-y-5">
                {after.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <span className="shrink-0 mt-[7px] w-[5px] h-[1px]" style={{ background: C.lavender }} />
                    <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.8)" }}
                      className="font-light text-[14px] leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={250}>
          <div className="text-center mt-14">
            <CTAButton large>Schreib AUSBILDUNG auf Instagram</CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
function Testimonials() {
  const quotes = [
    {
      text: "Du hast mir geholfen, den Kern des Anteils in mir zu erkennen, der Angst hatte, sichtbar zu sein. In den letzten Wochen fühle ich mich deutlich sicherer darin, mich zu zeigen und meine Mission zu teilen. Danke, dass du mich dabei unterstützt hast, meine Vision wirklich zu verkörpern.",
      name: "Stasha",
      context: "Nach 1 Monat PACA",
    },
    {
      text: "Je mehr ich auf mich höre, meinen Gefühlen Raum gebe und mich authentisch zeige, desto lebendiger und freier fühle ich mich. Der Widerstand, mich anzupassen oder es allen recht zu machen, ist zwar manchmal noch da, aber er wird leiser. Es fühlt sich unglaublich heilsam an.",
      name: "Sonja",
      context: "Nach 2 Monaten PACA",
    },
    {
      text: "Mir ist bewusst geworden, wie krass ich mich selbst limitiere und Angst vor meiner Größe hatte. Ich habe einen mutigen Schritt in meiner Selbstständigkeit gemacht und die Angst dahinter transformieren können. Jetzt habe ich richtig Lust, das groß aufzuziehen und zu sehen, wie gut etwas werden darf.",
      name: "Aylin",
      context: "Nach 3 Monaten PACA",
    },
  ];

  return (
    <section className="py-28 md:py-40 px-6 sm:px-10"
      style={{ background: C.bg }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-20">
            <Kicker>Stimmen aus der Ausbildung</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12]">
              Echte Stimmen,{" "}
              <em className="italic" style={{ color: C.lavender }}>echte Veränderungen.</em>
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="p-8 sm:p-10 h-full flex flex-col justify-between"
                style={{ background: C.cream }}>
                <div>
                  <span style={{ fontFamily: "var(--font-heading)", color: C.lavender }}
                    className="block text-4xl leading-none italic mb-5">
                    &ldquo;
                  </span>
                  <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                    className="text-[17px] italic leading-relaxed">
                    {q.text}
                  </p>
                </div>
                <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
                  className="text-[11px] tracking-[0.15em] uppercase mt-8 font-medium">
                  {q.name}, {q.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SOUL BUSINESS ───────────────────────────────────────────────────────────
function SoulBusiness() {
  const lines = [
    "Endlich aufzuhören, auf dein Leben zu warten.",
    "Dir etwas Eigenes aufzubauen.",
    "Mit Menschen zu arbeiten, die du wirklich magst.",
    "Deine Stimme zu benutzen.",
    "Deinen Ideen zu vertrauen.",
  ];

  return (
    <section className="py-28 md:py-40 px-6 sm:px-10"
      style={{ background: C.cream }}>
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <Kicker>Mehr als eine Ausbildung</Kicker>
          <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
            className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12] mb-10">
            Vielleicht geht es dir gar nicht darum,{" "}
            <em className="italic" style={{ color: C.lavender }}>Astrologie zu lernen.</em>
          </h2>
          <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
            className="text-xl sm:text-2xl italic leading-relaxed mb-12">
            Vielleicht geht es dir darum,
          </p>
        </Reveal>

        <div className="space-y-3 mb-14">
          {lines.map((line, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="flex gap-5 items-center py-4 px-6"
                style={{ background: C.bg }}>
                <div className="shrink-0 w-[6px] h-[6px] rounded-full" style={{ background: C.lavender }} />
                <p style={{ fontFamily: "var(--font-body)", color: C.dark }}
                  className="font-light text-[15px]">
                  {line}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
            className="text-xl sm:text-2xl italic leading-relaxed">
            Und morgens aufzuwachen mit dem Gefühl:{" "}
            <span style={{ color: C.lavender }}>
              Geil, mein Leben fühlt sich so nach mir an.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── WHY THIS COMBINATION ────────────────────────────────────────────────────
function WhyMethod() {
  const pillars = [
    {
      num: "01",
      title: "Psychologische Astrologie",
      desc: "Verstehe die tiefsten Muster, Blockaden und Potenziale. Nicht oberflächlich. So, dass es wirklich etwas auslöst.",
    },
    {
      num: "02",
      title: "Nervensystemarbeit",
      desc: "Verstehen reicht nicht. Veränderung passiert im Körper. Du lernst, dein Nervensystem zu regulieren und andere dabei zu begleiten.",
    },
    {
      num: "03",
      title: "Coaching",
      desc: "Nicht nur analysieren. Menschen sicher durch Prozesse führen. Mit Struktur, Klarheit und echtem Handwerk.",
    },
    {
      num: "04",
      title: "Verkörperung",
      desc: "Wissen, das nicht gelebt wird, verändert nichts. Hier integrierst du alles in dein Leben und dein Business.",
    },
  ];

  return (
    <section className="overflow-hidden">
      <div className="grid md:grid-cols-2">
        {/* LEFT: photo */}
        <Reveal from="left">
          <div className="relative aspect-[3/4] md:aspect-auto md:h-full min-h-[500px]">
            <img src="/method.jpg" alt="Miia Moon Coaching Ausbildung"
              className="absolute inset-0 w-full h-full object-cover object-top" />
          </div>
        </Reveal>

        {/* RIGHT */}
        <div className="px-8 sm:px-16 py-28 md:py-40 flex flex-col justify-center"
          style={{ background: C.bg }}>
          <Reveal from="right">
            <Kicker>Warum diese Kombination</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem] leading-[1.12] mb-12">
              Vier Säulen.{" "}
              <em className="italic" style={{ color: C.lavender }}>Eine Transformation.</em>
            </h2>
          </Reveal>

          <div className="space-y-10">
            {pillars.map((p, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="flex gap-6 items-start">
                  <span style={{ fontFamily: "var(--font-heading)", color: C.lavender }}
                    className="shrink-0 text-sm italic pt-0.5 w-8">
                    {p.num}
                  </span>
                  <div>
                    <p style={{ fontFamily: "var(--font-body)", color: C.dark }}
                      className="font-medium text-[14px] mb-1 tracking-wide">
                      {p.title}
                    </p>
                    <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                      className="font-light text-[14px] leading-[1.7]">
                      {p.desc}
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

// ─── MODULES ─────────────────────────────────────────────────────────────────
function Modules() {
  const modules = [
    { num: "01", title: "Psychologische Astrologie verstehen", sub: "Klare, tiefe Deutung von Geburtshoroskopen" },
    { num: "02", title: "Emotionen & Identität", sub: "Dein inneres System erkennen und integrieren" },
    { num: "03", title: "Kommunikation & Sichtbarkeit", sub: "Deine Stimme finden und dich zeigen" },
    { num: "04", title: "Selbstwert, Geld & Beziehungen", sub: "Muster erkennen und verändern" },
    { num: "05", title: "Ängste & Intuition", sub: "Sicherheit im Unbekannten entwickeln" },
    { num: "06", title: "Blockaden lösen", sub: "Dein inneres Drehbuch neu schreiben" },
    { num: "07", title: "Wachstum & Ausrichtung", sub: "Vertrauen und Richtung finden" },
    { num: "08", title: "Transite & Lebensphasen", sub: "Timing und Zyklen verstehen" },
    { num: "09", title: "Praxis: Readings & Coaching", sub: "Echte Begleitung lernen" },
    { num: "10", title: "Dein Soul Business", sub: "Sichtbar werden und losgehen" },
  ];

  return (
    <section className="py-28 md:py-40 px-6 sm:px-10"
      style={{ background: C.dark }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-20">
            <Kicker light>Die 10 Module</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.bg, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12] mb-4">
              Dein Weg.{" "}
              <em className="italic" style={{ color: C.lavender }}>Schritt für Schritt.</em>
            </h2>
            <p style={{ fontFamily: "var(--font-body)", color: C.light }}
              className="font-light text-[14px] mt-6 max-w-md mx-auto leading-[1.8]">
              10 Monate. 10 Module. Jedes baut auf dem vorherigen auf.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-12">
          {modules.map((mod, i) => (
            <Reveal key={i} delay={i * 35} from={i < 5 ? "left" : "right"}>
              <div className="flex gap-5 items-start py-5"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ fontFamily: "var(--font-heading)", color: C.lavender }}
                  className="shrink-0 text-xs italic pt-1 w-7">
                  {mod.num}
                </span>
                <div>
                  <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.85)" }}
                    className="font-medium text-[13px]">
                    {mod.title}
                  </p>
                  <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.35)" }}
                    className="font-light text-[12px] mt-0.5">
                    {mod.sub}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <div className="text-center mt-16">
            <p style={{ fontFamily: "var(--font-body)", color: C.light }}
              className="font-light text-[13px] leading-relaxed">
              Monatliche Live Calls &middot; Live Samstage &middot; Alle Aufzeichnungen inklusive
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── STORY ───────────────────────────────────────────────────────────────────
function Story() {
  return (
    <section className="py-28 md:py-40 px-6 sm:px-10"
      style={{ background: C.bg }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">

          <Reveal from="left">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <img src="/story.jpg" alt="Miia Moon"
                className="absolute inset-0 w-full h-full object-cover object-center" />
            </div>
          </Reveal>

          <Reveal from="right" delay={100}>
            <div>
              <Kicker>Über Miia</Kicker>
              <div className="space-y-6">
                <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                  className="font-light leading-[1.9] text-[15px]">
                  Ich dachte lange, ich bräuchte noch eine Ausbildung, noch ein Zertifikat, noch mehr Wissen. Aber egal wie viel ich gelernt habe:
                </p>
                <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                  className="text-xl sm:text-2xl italic leading-relaxed">
                  Mein Leben hat sich erst verändert, als ich aufgehört habe, mich zu verstecken.
                  Als ich angefangen habe, meiner Stimme zu vertrauen.
                </p>
                <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                  className="font-light leading-[1.9] text-[15px]">
                  Genau deshalb gibt es PACA, nicht damit du noch mehr Wissen sammelst, sondern damit du anfängst, das Leben zu leben, auf das du so richtig Bock hast.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── INVESTMENT ──────────────────────────────────────────────────────────────
function Investment() {
  return (
    <section className="py-28 md:py-40 px-6 sm:px-10"
      style={{ background: C.cream }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <Kicker>Investment</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12] mb-6">
              Deine Investition{" "}
              <em className="italic" style={{ color: C.lavender }}>in dich selbst.</em>
            </h2>
            <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
              className="font-light text-[15px] leading-[1.8] max-w-lg mx-auto">
              Diese Ausbildung ist für dich, wenn du bereit bist,
              dich selbst in diesem Prozess mitzunehmen und wirklich loszugehen.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="max-w-2xl mx-auto mb-20">
            <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-xl sm:text-2xl italic leading-relaxed mb-10">
              Was du aus PACA mitnimmst
            </p>
            <div className="space-y-4">
              {[
                "Du lernst Astrologie auf einem Niveau, mit dem du professionelle Readings geben kannst.",
                "Du lernst Menschen sicher durch Veränderungsprozesse zu begleiten und wirkliche Ergebnisse zu erzielen.",
                "Du entwickelst die Selbstführung, Sichtbarkeit und Klarheit, um für deine Vision loszugehen.",
                "Du baust das Fundament für eine Arbeit auf, die sich wirklich nach dir anfühlt.",
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span style={{ color: C.lavender }} className="shrink-0 text-[14px] mt-[1px]">&#10003;</span>
                  <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                    className="font-light text-[15px] leading-[1.7]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
              className="text-[13px] font-light mt-8 tracking-wide">
              10 Monate. Live Calls. Praxis. Community.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-[1.2fr_1fr] gap-6 items-start">
          <Reveal from="left">
            <div className="p-12 sm:p-14" style={{ background: C.dark }}>
              <p style={{ fontFamily: "var(--font-body)", color: C.bg, fontWeight: 600 }}
                className="text-[11px] tracking-[0.2em] uppercase mb-4">
                Early Bird bis 02.08.2026
              </p>
              <span style={{ fontFamily: "var(--font-heading)", color: C.bg, fontWeight: 300 }}
                className="block text-[3.5rem] sm:text-[4rem] leading-none mb-1">
                2.600 &euro;
              </span>
              <p style={{ fontFamily: "var(--font-body)", color: C.light }}
                className="text-[13px] font-light mb-2">
                <span style={{ textDecoration: "line-through", color: "rgba(255,255,255,0.35)" }}>Regulär 3.860 &euro;</span>
              </p>
              <p style={{ fontFamily: "var(--font-body)", color: C.lavSoft }}
                className="text-[12px] font-light mb-10">
                Spare 1.260 € gegenüber dem regulären Preis. Dies ist der niedrigste Preis, zu dem die Ausbildung jemals verfügbar sein wird. Auch in 3 oder 6 Raten zahlbar.
              </p>
              <div className="space-y-3 mb-12">
                {[
                  "10 Module über 10 Monate",
                  "Monatliche Live Calls + Live Samstage",
                  "Alle Aufzeichnungen inklusive",
                  "Lebenslanger Zugriff",
                  "Ausbildungsstart 22. August 2026",
                ].map((feat, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <div className="w-4 h-[1px] shrink-0" style={{ background: C.lavender }} />
                    <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.7)" }}
                      className="text-[13px] font-light">
                      {feat}
                    </p>
                  </div>
                ))}
              </div>
              <CTAButton variant="lavender" large>Schreib AUSBILDUNG auf Instagram</CTAButton>
            </div>
          </Reveal>

          <Reveal from="right" delay={100}>
            <div className="space-y-4">
              <div className="p-8" style={{ background: C.bg }}>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 500 }}
                  className="text-[10px] tracking-[0.3em] uppercase mb-2">
                  3 Raten
                </p>
                <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                  className="text-2xl">
                  3 &times; 890 &euro;
                </p>
              </div>

              <div className="p-8" style={{ background: C.bg }}>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 500 }}
                  className="text-[10px] tracking-[0.3em] uppercase mb-2">
                  6 Raten
                </p>
                <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                  className="text-2xl">
                  6 &times; 440 &euro;
                </p>
              </div>

              <div className="p-8" style={{ background: C.bg }}>
                <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                  className="text-[13px] font-light leading-relaxed">
                  Schreib mir einfach AUSBILDUNG auf Instagram und wir besprechen alles Weitere persönlich.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
            className="text-[11px] font-light leading-relaxed mt-14 max-w-xl text-center mx-auto">
            Hinweis: Diese Ausbildung dient der persönlichen und beruflichen Weiterbildung.
            Sie ersetzt keine medizinische oder psychotherapeutische Behandlung.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const items = [
    { q: "Brauche ich Vorkenntnisse in Astrologie?", a: "Nein. Die Ausbildung ist so aufgebaut, dass du ohne Vorkenntnisse einsteigen kannst. Alles wird von Grund auf vermittelt, verbunden mit Praxis und innerer Arbeit." },
    { q: "Ist das eine Astrologen oder Coaching Ausbildung?", a: "Beides. Du lernst psychologische Astrologie auf professionellem Niveau: Geburtshoroskope deuten, Transite lesen, Lebensphasen einordnen. Gleichzeitig lernst du echte Coaching Techniken, Nervensystemarbeit und somatische Methoden, um Menschen nicht nur zu analysieren, sondern sie sicher durch Prozesse zu begleiten. Dazu kommen Business Aufbau, Personal Branding und Sichtbarkeit. Psychologische Astrologie, Coaching und Verkörperung in einer Ausbildung." },
    { q: "Wie lange habe ich Zugriff?", a: "Du hast lebenslangen Zugriff auf alle Videomodule und Skripte." },
    { q: "Kann ich neben meinem Job teilnehmen?", a: "Ja. Die Ausbildung ist online und so gestaltet, dass du sie neben deinem Alltag integrieren kannst. Alle Live Calls werden aufgezeichnet." },
    { q: "Wie läuft die Anmeldung?", a: "Schreib mir einfach AUSBILDUNG auf Instagram. Wir besprechen alles Weitere persönlich und ich beantworte dir alle Fragen." },
  ];

  return (
    <section className="py-28 md:py-40 px-6 sm:px-10"
      style={{ background: C.bg }}>
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <Kicker>Häufige Fragen</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem]">
              FAQ
            </h2>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div>
            {items.map((item, i) => (
              <div key={i} style={{ borderBottom: `1px solid ${C.sand}` }}>
                <button onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex justify-between items-center py-7 text-left cursor-pointer">
                  <span style={{ fontFamily: "var(--font-body)", color: C.dark }}
                    className="font-medium text-[14px] pr-8">
                    {item.q}
                  </span>
                  <span style={{ fontFamily: "var(--font-heading)", color: C.lavender }}
                    className="shrink-0 text-xl font-light">
                    {open === i ? "\u2212" : "+"}
                  </span>
                </button>
                <div style={{
                  maxHeight: open === i ? "200px" : "0",
                  overflow: "hidden",
                  transition: "max-height 0.3s ease",
                }}>
                  <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                    className="pb-7 font-light leading-[1.8] text-[14px]">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FINAL CTA ───────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      <img src="/cta.jpg" alt=""
        className="absolute inset-0 w-full h-full object-cover object-center" />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(44,40,37,0.88) 0%, rgba(44,40,37,0.70) 50%, rgba(44,40,37,0.50) 100%)" }} />

      <div className="relative z-10 w-full px-8 sm:px-16 py-24 md:py-32 max-w-3xl mx-auto text-center">
        <Reveal>
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.5)" }}
            className="font-light text-[15px] leading-[1.9] mb-10 max-w-xl mx-auto">
            Du bist nicht nur hier, weil du Astrologie lernen willst.
            Du bist hier, weil du spürst, dass mehr in dir steckt: mehr Leben, mehr Fülle und mehr Einfluss.
          </p>
          <h2 style={{ fontFamily: "var(--font-heading)", color: C.bg, fontWeight: 300 }}
            className="text-[1.8rem] sm:text-[2.4rem] md:text-[3rem] italic leading-[1.15] mb-10 max-w-2xl mx-auto">
            PACA gibt dir die Werkzeuge &amp; einen Raum, in dem du aufhörst, dich kleinzuhalten,{" "}
            <span style={{ color: C.lavender }}>
              damit du für das losgehst, wofür du eigentlich hergekommen bist.
            </span>
          </h2>
          <p style={{ fontFamily: "var(--font-heading)", color: "rgba(255,255,255,0.6)", fontWeight: 300 }}
            className="text-lg italic mb-12">
            Ich freue mich darauf, dich zu begleiten.
          </p>
          <CTAButton variant="lavender" large>Ausbildung anfragen</CTAButton>
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.25)" }}
            className="mt-6 text-[11px] font-light tracking-wide">
            10 Module &middot; 10 Monate &middot; Ausbildungsstart 22. August 2026
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-10 px-6"
      style={{ background: C.dark }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo light />
        <div className="flex items-center gap-8">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.4)" }}
            className="text-[11px] tracking-widest uppercase hover:text-white transition-colors">
            Instagram
          </a>
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.2)" }}
            className="text-[11px] tracking-widest uppercase">
            &copy; 2026 Miia Moon
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── PAGE ────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Recognition />
        <TransformationSplit />
        <Testimonials />
        <SoulBusiness />
        <WhyMethod />
        <Modules />
        <Story />
        <Investment />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

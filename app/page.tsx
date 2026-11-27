"use client";

import { useEffect, useRef, useState, useCallback } from "react";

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

// ─── Black Friday Config ────────────────────────────────────────────────────
const BF_END = new Date("2026-11-30T23:59:59+01:00"); // Europe/Berlin
const PAYPAL_EINMALZAHLUNG = "https://www.paypal.com/ncp/payment/CB4TLD5884AXU";
const INSTAGRAM_URL = "https://www.instagram.com/miiamoon.astrologie?igsh=d24yemN0aWN6cmF5&utm_source=qr";

function useIsBlackFriday() {
  const [isBF, setIsBF] = useState(true);
  useEffect(() => {
    const check = () => setIsBF(new Date() <= BF_END);
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);
  return isBF;
}

function useCountdown() {
  const calc = useCallback(() => {
    const diff = BF_END.getTime() - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, over: true };
    return {
      d: Math.floor(diff / 86_400_000),
      h: Math.floor((diff % 86_400_000) / 3_600_000),
      m: Math.floor((diff % 3_600_000) / 60_000),
      s: Math.floor((diff % 60_000) / 1_000),
      over: false,
    };
  }, []);
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1_000);
    return () => clearInterval(id);
  }, [calc]);
  return time;
}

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

// ─── Buttons ────────────────────────────────────────────────────────────────
function CTAButton({ children, variant = "dark", large = false, href }: {
  children: React.ReactNode; variant?: "dark" | "light" | "lavender"; large?: boolean; href?: string;
}) {
  const base = `inline-block tracking-[0.14em] uppercase font-medium transition-all duration-300 active:scale-[0.98] text-center ${large ? "px-10 sm:px-12 py-[18px] text-[11px]" : "px-9 py-[14px] text-[10px]"}`;
  const styles: Record<string, React.CSSProperties> = {
    dark: { background: C.dark, color: C.bg, border: "none" },
    light: { background: "transparent", color: C.bg, border: `1px solid rgba(255,255,255,0.25)` },
    lavender: { background: C.lavender, color: C.white, border: "none" },
  };
  return (
    <a href={href || INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
      className={base}
      style={{ fontFamily: "var(--font-body)", borderRadius: "0", ...styles[variant] }}
      onMouseEnter={e => {
        if (variant === "dark") (e.currentTarget as HTMLElement).style.background = "#3E3835";
        else if (variant === "lavender") (e.currentTarget as HTMLElement).style.background = "#A698B8";
        else (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background = styles[variant].background as string;
      }}
    >
      {children}
    </a>
  );
}

function SecondaryButton({ children, href }: { children: React.ReactNode; href?: string }) {
  return (
    <a href={href || INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
      className="inline-block tracking-[0.14em] uppercase font-medium transition-all duration-300 active:scale-[0.98] px-10 sm:px-12 py-[16px] text-[11px] text-center"
      style={{ fontFamily: "var(--font-body)", borderRadius: "0", background: "transparent", color: C.dark, border: `1px solid ${C.sand}` }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = C.taupe; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.sand; }}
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
            background: "transparent", opacity: 0.8,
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
  const isBF = useIsBlackFriday();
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
        {isBF ? (
          <CTAButton href={PAYPAL_EINMALZAHLUNG}>Jetzt Platz sichern</CTAButton>
        ) : (
          <CTAButton href={INSTAGRAM_URL}>Ausbildung anfragen</CTAButton>
        )}
      </div>
    </nav>
  );
}

// ─── COUNTDOWN ──────────────────────────────────────────────────────────────
function CountdownDisplay() {
  const { d, h, m, s, over } = useCountdown();
  if (over) return null;
  const units = [
    { label: "Tage", val: d }, { label: "Std", val: h },
    { label: "Min", val: m }, { label: "Sek", val: s },
  ];
  return (
    <div className="flex gap-3 sm:gap-4 justify-center">
      {units.map(u => (
        <div key={u.label} className="flex flex-col items-center">
          <span style={{ fontFamily: "var(--font-heading)", color: C.dark }}
            className="text-[1.6rem] sm:text-[2rem] font-light tabular-nums leading-none">
            {String(u.val).padStart(2, "0")}
          </span>
          <span style={{ fontFamily: "var(--font-body)", color: C.taupe }}
            className="text-[9px] tracking-[0.2em] uppercase mt-1">{u.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  const isBF = useIsBlackFriday();
  return (
    <section className="relative min-h-screen grid md:grid-cols-2 overflow-hidden">
      <div className="relative flex flex-col justify-between px-8 sm:px-16 lg:px-20 pt-40 pb-16 sm:pb-20"
        style={{ background: C.cream }}>
        <div className="relative z-10">
          <Reveal delay={80}>
            <p style={{ fontFamily: "var(--font-heading)", color: C.lavender, fontWeight: 600, whiteSpace: "nowrap" }}
              className="text-[1rem] sm:text-[1.2rem] md:text-[1.4rem] tracking-wide mb-10">
              Psychologische Astrologie Coaching Ausbildung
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
          {isBF ? (
            <Reveal delay={240}>
              <div className="p-6 sm:p-8 mb-6" style={{ background: C.bg }}>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 600 }}
                  className="text-[10px] tracking-[0.3em] uppercase mb-3">
                  Black Friday Special
                </p>
                <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                  className="text-[13px] font-light mb-1">
                  Neuer PACA Durchgang ab 21. März 2027
                </p>
                <div className="flex items-baseline gap-3 mb-1">
                  <span style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                    className="text-[2.2rem] sm:text-[2.6rem] leading-none">2.750 &euro;</span>
                  <span style={{ fontFamily: "var(--font-body)", color: C.taupe, textDecoration: "line-through" }}
                    className="text-[14px]">3.100 &euro; Early Bird</span>
                </div>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender }}
                  className="text-[13px] font-medium mb-4">350 &euro; sparen bei Einmalzahlung</p>
                <div className="mb-4"><CountdownDisplay /></div>
                <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
                  className="text-[11px] font-light mb-5">Nur bis 30. November 2026</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <CTAButton large href={PAYPAL_EINMALZAHLUNG}>Jetzt Platz für 2.750 &euro; sichern</CTAButton>
                  <SecondaryButton href={INSTAGRAM_URL}>Ratenzahlung anfragen</SecondaryButton>
                </div>
                <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
                  className="text-[11px] mt-4 font-light tracking-wide">
                  Auch in 3 oder 6 Monatsraten möglich
                </p>
              </div>
            </Reveal>
          ) : (
            <Reveal delay={240}>
              <div className="mb-6">
                <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                  className="text-[13px] font-light mb-3">Neuer PACA Durchgang ab 21. März 2027</p>
                <div className="flex items-baseline gap-3 mb-4">
                  <span style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                    className="text-[2.2rem] sm:text-[2.6rem] leading-none">3.100 &euro;</span>
                  <span style={{ fontFamily: "var(--font-body)", color: C.lavender }}
                    className="text-[13px] font-medium">Early Bird</span>
                </div>
                <CTAButton large href={INSTAGRAM_URL}>Ausbildung anfragen</CTAButton>
                <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
                  className="text-[11px] mt-4 font-light tracking-wide">
                  10 Module &middot; 10 Monate &middot; Online &middot; Start 21. März 2027</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
      <div className="relative min-h-[60vh] md:min-h-screen">
        <img src="/hero.jpg" alt="Miia Moon, Psychologische Astrologie Coaching Ausbildung"
          className="absolute inset-0 w-full h-full object-cover object-top" />
      </div>
    </section>
  );
}

// ─── FÜR WEN ────────────────────────────────────────────────────────────────
function FuerWen() {
  const groupA = [
    "Verstehen, warum du immer wieder in dieselben Muster fällst",
    "Deinen Selbstwert stärken, ohne dich ständig beweisen zu müssen",
    "Beziehungen besser verstehen, zu dir und zu anderen",
    "Alte Schutzstrategien erkennen, die dich kleinhalten",
    "Endlich Klarheit darüber, wer du bist und was du wirklich willst",
  ];
  const groupB = [
    "Geburtshoroskope auf einem tiefen, psychologischen Niveau deuten",
    "Coaching und Astrologie verbinden",
    "Richtig gute Readings geben, die wirklich was auslösen",
    "Dein bestehendes Business mit Astrologie erweitern",
    "Deine eigene astrologische Coaching Praxis aufbauen",
  ];
  return (
    <section className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.bg }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-20">
            <Kicker>Für wen ist PACA</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12]">
              Für dich. Für andere.{" "}
              <em className="italic" style={{ color: C.lavender }}>Für das, was du daraus erschaffen willst.</em>
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          <Reveal from="left">
            <div className="p-10 sm:p-12 h-full" style={{ background: C.cream }}>
              <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 500 }}
                className="text-[10px] tracking-[0.3em] uppercase mb-3">Für dich persönlich</p>
              <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                className="text-xl italic leading-relaxed mb-8">
                Du willst endlich verstehen, warum du so tickst, wie du tickst. Deine Muster, deine Reaktionen, deine blinden Flecken.
              </p>
              <div className="space-y-4">
                {groupA.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="shrink-0 w-[6px] h-[6px] rounded-full mt-[7px]" style={{ background: C.lavender }} />
                    <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                      className="font-light text-[14px] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal from="right" delay={100}>
            <div className="p-10 sm:p-12 h-full" style={{ background: C.cream }}>
              <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 500 }}
                className="text-[10px] tracking-[0.3em] uppercase mb-3">Für deine berufliche Praxis</p>
              <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                className="text-xl italic leading-relaxed mb-8">
                Du willst mit Menschen arbeiten. Richtig. Nicht oberflächlich, sondern so, dass es wirklich was bewegt.
              </p>
              <div className="space-y-4">
                {groupB.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="shrink-0 w-[6px] h-[6px] rounded-full mt-[7px]" style={{ background: C.lavender }} />
                    <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                      className="font-light text-[14px] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── RECOGNITION ─────────────────────────────────────────────────────────────
function Recognition() {
  const points = [
    "Du kannst wissen, dass du gut genug bist, und trotzdem ständig versuchen, dich zu beweisen.",
    "Du sammelst Wissen, aber im entscheidenden Moment reagierst du trotzdem wieder genauso wie immer.",
    "Du hältst dich zurück, obwohl du genau spürst, dass da noch mehr ist.",
    "Du willst Menschen helfen, aber du weißt nicht, wie du das wirklich professionell machst.",
    "Sobald es darum geht, dich zu zeigen, kommen die Zweifel.",
    "Und manchmal sind genau die Eigenschaften, die du an dir ablehnst, die Anteile, die du als Kind nicht leben durftest.",
  ];
  return (
    <section className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.cream }}>
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <Kicker>Erkennst du das?</Kicker>
          <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
            className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12] mb-16">
            Vielleicht spürst du schon länger, dass{" "}
            <em className="italic" style={{ color: C.lavender }}>mehr in dir steckt.</em>
          </h2>
        </Reveal>
        <div className="space-y-3">
          {points.map((p, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="flex gap-5 items-center py-5 px-6"
                style={{ background: C.bg, borderRadius: 0 }}>
                <div className="shrink-0 w-[6px] h-[6px] rounded-full" style={{ background: C.lavender }} />
                <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                  className="font-light text-[15px]">{p}</p>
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

// ─── TRANSFORMATION ─────────────────────────────────────────────────────────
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
    <section className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.bg }}>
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
          <Reveal from="left">
            <div className="p-10 sm:p-12 h-full" style={{ background: C.cream }}>
              <p style={{ fontFamily: "var(--font-body)", color: C.taupe, fontWeight: 500 }}
                className="text-[10px] tracking-[0.3em] uppercase mb-10">Vor der Ausbildung</p>
              <div className="space-y-5">
                {before.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <span className="shrink-0 mt-[7px] w-[5px] h-[1px]" style={{ background: C.taupe }} />
                    <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                      className="font-light text-[14px] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal from="right" delay={100}>
            <div className="p-10 sm:p-12 h-full" style={{ background: C.dark }}>
              <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 500 }}
                className="text-[10px] tracking-[0.3em] uppercase mb-10">Nach der Ausbildung</p>
              <div className="space-y-5">
                {after.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <span className="shrink-0 mt-[7px] w-[5px] h-[1px]" style={{ background: C.lavender }} />
                    <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.8)" }}
                      className="font-light text-[14px] leading-relaxed">{item}</p>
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
      name: "Stasha", context: "Nach 1 Monat PACA",
    },
    {
      text: "Je mehr ich auf mich höre, meinen Gefühlen Raum gebe und mich authentisch zeige, desto lebendiger und freier fühle ich mich. Der Widerstand, mich anzupassen oder es allen recht zu machen, ist zwar manchmal noch da, aber er wird leiser. Es fühlt sich unglaublich heilsam an.",
      name: "Sonja", context: "Nach 2 Monaten PACA",
    },
    {
      text: "Mir ist bewusst geworden, wie krass ich mich selbst limitiere und Angst vor meiner Größe hatte. Ich habe einen mutigen Schritt in meiner Selbstständigkeit gemacht und die Angst dahinter transformieren können. Jetzt habe ich richtig Lust, das groß aufzuziehen und zu sehen, wie gut etwas werden darf.",
      name: "Aylin", context: "Nach 3 Monaten PACA",
    },
  ];
  return (
    <section className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.bg }}>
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
              <div className="p-8 sm:p-10 h-full flex flex-col justify-between" style={{ background: C.cream }}>
                <div>
                  <span style={{ fontFamily: "var(--font-heading)", color: C.lavender }}
                    className="block text-4xl leading-none italic mb-5">&ldquo;</span>
                  <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                    className="text-[17px] italic leading-relaxed">{q.text}</p>
                </div>
                <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
                  className="text-[11px] tracking-[0.15em] uppercase mt-8 font-medium">{q.name}, {q.context}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SOUL BUSINESS ──────────────────────────────────────────────────────────
function SoulBusiness() {
  const lines = [
    "Endlich aufzuhören, auf dein Leben zu warten.",
    "Dir etwas Eigenes aufzubauen.",
    "Mit Menschen zu arbeiten, die du wirklich magst.",
    "Deine Stimme zu benutzen.",
    "Deinen Ideen zu vertrauen.",
  ];
  return (
    <section className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.cream }}>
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
              <div className="flex gap-5 items-center py-4 px-6" style={{ background: C.bg }}>
                <div className="shrink-0 w-[6px] h-[6px] rounded-full" style={{ background: C.lavender }} />
                <p style={{ fontFamily: "var(--font-body)", color: C.dark }}
                  className="font-light text-[15px]">{line}</p>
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

// ─── WHY METHOD ─────────────────────────────────────────────────────────────
function WhyMethod() {
  const pillars = [
    { num: "01", title: "Psychologische Astrologie", desc: "Versteh die tiefsten Muster, Blockaden und Potenziale. Nicht oberflächlich. So, dass es wirklich was auslöst." },
    { num: "02", title: "Nervensystemarbeit", desc: "Verstehen allein reicht nicht. Echte Veränderung passiert im Körper. Du lernst, dein Nervensystem zu regulieren und andere dabei zu begleiten." },
    { num: "03", title: "Coaching", desc: "Nicht nur analysieren. Menschen sicher durch Prozesse führen. Mit Struktur, Klarheit und echtem Handwerk." },
    { num: "04", title: "Verkörperung", desc: "Wissen, das du nicht lebst, verändert gar nichts. Hier integrierst du alles in dein Leben und dein Business." },
  ];
  return (
    <section className="overflow-hidden">
      <div className="grid md:grid-cols-2">
        <Reveal from="left">
          <div className="relative aspect-[3/4] md:aspect-auto md:h-full min-h-[500px]">
            <img src="/method.jpg" alt="Miia Moon Coaching Ausbildung"
              className="absolute inset-0 w-full h-full object-cover object-top" />
          </div>
        </Reveal>
        <div className="px-8 sm:px-16 py-28 md:py-40 flex flex-col justify-center" style={{ background: C.bg }}>
          <Reveal from="right">
            <Kicker>Warum diese Kombination</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem] leading-[1.12] mb-12">
              Vier Säulen,{" "}
              <em className="italic" style={{ color: C.lavender }}>eine Transformation.</em>
            </h2>
          </Reveal>
          <div className="space-y-10">
            {pillars.map((p, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="flex gap-6 items-start">
                  <span style={{ fontFamily: "var(--font-heading)", color: C.lavender }}
                    className="shrink-0 text-sm italic pt-0.5 w-8">{p.num}</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-body)", color: C.dark }}
                      className="font-medium text-[14px] mb-1 tracking-wide">{p.title}</p>
                    <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                      className="font-light text-[14px] leading-[1.7]">{p.desc}</p>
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
    <section className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.dark }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-20">
            <Kicker light>Die 10 Module</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.bg, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.4rem] leading-[1.12] mb-4">
              Dein Weg,{" "}
              <em className="italic" style={{ color: C.lavender }}>Schritt für Schritt.</em>
            </h2>
            <p style={{ fontFamily: "var(--font-body)", color: C.light }}
              className="font-light text-[14px] mt-6 max-w-md mx-auto leading-[1.8]">
              10 Monate. 10 Module.
            </p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-x-12">
          {modules.map((mod, i) => (
            <Reveal key={i} delay={i * 35} from={i < 5 ? "left" : "right"}>
              <div className="flex gap-5 items-start py-5"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ fontFamily: "var(--font-heading)", color: C.lavender }}
                  className="shrink-0 text-xs italic pt-1 w-7">{mod.num}</span>
                <div>
                  <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.85)" }}
                    className="font-medium text-[13px]">{mod.title}</p>
                  <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.35)" }}
                    className="font-light text-[12px] mt-0.5">{mod.sub}</p>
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
    <section className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.bg }}>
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
                  Ich dachte lange, ich bräuchte noch eine Ausbildung, noch ein Zertifikat, noch mehr Wissen. Aber egal wie viel ich gelernt hab:
                </p>
                <p style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                  className="text-xl sm:text-2xl italic leading-relaxed">
                  Mein Leben hat sich erst verändert, als ich aufgehört habe, mich zu verstecken.
                  Als ich angefangen habe, meiner Stimme zu vertrauen.
                </p>
                <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                  className="font-light leading-[1.9] text-[15px]">
                  Genau deshalb gibt es PACA. Nicht damit du noch mehr Wissen sammelst, sondern damit du endlich anfängst, das zu leben, wofür du wirklich hier bist.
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
  const isBF = useIsBlackFriday();
  return (
    <section id="pricing" className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.cream }}>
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
            {isBF && (
              <div className="mt-6 mb-2">
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 600 }}
                  className="text-[11px] tracking-[0.25em] uppercase mb-4">
                  Black Friday Special &middot; nur bis 30. November 2026
                </p>
                <CountdownDisplay />
              </div>
            )}
          </div>
        </Reveal>
        {isBF ? (
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <Reveal from="left" className="md:col-span-1">
              <div className="p-10 sm:p-12 relative" style={{ background: C.dark }}>
                <div className="absolute top-0 right-0 px-4 py-2" style={{ background: C.lavender }}>
                  <span style={{ fontFamily: "var(--font-body)", color: C.white }}
                    className="text-[9px] tracking-[0.2em] uppercase font-semibold">Bester Preis</span>
                </div>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavSoft, fontWeight: 500 }}
                  className="text-[10px] tracking-[0.3em] uppercase mb-6">Einmalzahlung</p>
                <span style={{ fontFamily: "var(--font-heading)", color: C.bg, fontWeight: 300 }}
                  className="block text-[3rem] sm:text-[3.5rem] leading-none mb-1">2.750 &euro;</span>
                <p style={{ fontFamily: "var(--font-body)" }} className="text-[13px] font-light mb-1">
                  <span style={{ textDecoration: "line-through", color: "rgba(255,255,255,0.35)" }}>3.100 &euro; Early Bird</span>
                </p>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender }}
                  className="text-[13px] font-medium mb-8">350 &euro; sparen</p>
                <div className="space-y-3 mb-10">
                  {["10 Module über 10 Monate", "Live Calls + Live Samstage", "Alle Aufzeichnungen inklusive", "Lebenslanger Zugriff", "Start: 21. März 2027"].map((feat, i) => (
                    <div key={i} className="flex gap-4 items-center">
                      <div className="w-4 h-[1px] shrink-0" style={{ background: C.lavender }} />
                      <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.7)" }}
                        className="text-[13px] font-light">{feat}</p>
                    </div>
                  ))}
                </div>
                <CTAButton variant="lavender" large href={PAYPAL_EINMALZAHLUNG}>Jetzt Platz sichern</CTAButton>
                <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.3)" }}
                  className="text-[10px] font-light mt-3 tracking-wide">Zahlung via PayPal &middot; Betrag sofort fällig</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="p-10 sm:p-12 h-full" style={{ background: C.bg }}>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 500 }}
                  className="text-[10px] tracking-[0.3em] uppercase mb-6">3 Monatsraten</p>
                <span style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                  className="block text-[2.4rem] leading-none mb-1">3 &times; 960 &euro;</span>
                <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                  className="text-[13px] font-light mb-1">Gesamtinvestition: 2.880 &euro;</p>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender }}
                  className="text-[13px] font-medium mb-8">220 &euro; sparen</p>
                <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                  className="text-[13px] font-light mb-8 leading-relaxed">Erste Rate bei Anmeldung. Weitere Raten monatlich.</p>
                <SecondaryButton href={INSTAGRAM_URL}>3 Raten anfragen</SecondaryButton>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="p-10 sm:p-12 h-full" style={{ background: C.bg }}>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender, fontWeight: 500 }}
                  className="text-[10px] tracking-[0.3em] uppercase mb-6">6 Monatsraten</p>
                <span style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                  className="block text-[2.4rem] leading-none mb-1">6 &times; 500 &euro;</span>
                <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                  className="text-[13px] font-light mb-1">Gesamtinvestition: 3.000 &euro;</p>
                <p style={{ fontFamily: "var(--font-body)", color: C.lavender }}
                  className="text-[13px] font-medium mb-8">100 &euro; sparen</p>
                <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                  className="text-[13px] font-light mb-8 leading-relaxed">Erste Rate bei Anmeldung. Weitere Raten monatlich.</p>
                <SecondaryButton href={INSTAGRAM_URL}>6 Raten anfragen</SecondaryButton>
              </div>
            </Reveal>
          </div>
        ) : (
          <Reveal>
            <div className="max-w-2xl mx-auto text-center">
              <span style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 300 }}
                className="block text-[3rem] sm:text-[3.5rem] leading-none mb-2">3.100 &euro;</span>
              <p style={{ fontFamily: "var(--font-body)", color: C.lavender }}
                className="text-[13px] font-medium mb-2">Early Bird</p>
              <p style={{ fontFamily: "var(--font-body)", color: C.muted }}
                className="text-[14px] font-light mb-8 leading-relaxed">
                10 Module &middot; 10 Monate &middot; Lebenslanger Zugriff &middot; Start 21. März 2027</p>
              <CTAButton large href={INSTAGRAM_URL}>Ausbildung anfragen</CTAButton>
              <p style={{ fontFamily: "var(--font-body)", color: C.taupe }}
                className="text-[12px] font-light mt-4">Auch in Raten zahlbar. Schreib mir einfach auf Instagram.</p>
            </div>
          </Reveal>
        )}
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
  const isBF = useIsBlackFriday();
  const items = [
    { q: "Brauche ich Vorkenntnisse in Astrologie?", a: "Nein. PACA ist so aufgebaut, dass du komplett ohne Vorkenntnisse einsteigen kannst. Alles wird von Grund auf vermittelt, verbunden mit Praxis und innerer Arbeit." },
    { q: "Ist das eine Astrologie oder Coaching Ausbildung?", a: "Beides. Du lernst psychologische Astrologie auf professionellem Niveau: Geburtshoroskope deuten, Transite lesen, Lebensphasen einordnen. Gleichzeitig lernst du echte Coaching Techniken, Nervensystemarbeit und somatische Methoden, um Menschen nicht nur zu analysieren, sondern sie sicher durch Prozesse zu begleiten. Dazu kommen Business Aufbau, Personal Branding und Sichtbarkeit." },
    { q: "Für wen ist PACA?", a: "Für Frauen, die sich selbst besser verstehen wollen: ihre Muster, Reaktionen und blinden Flecken. Und für Frauen, die das Wissen beruflich nutzen wollen, als Coach, für Readings oder als Erweiterung ihrer bestehenden Praxis." },
    { q: "Wie lange hab ich Zugriff?", a: "Lebenslang. Alle Videomodule und Skripte gehören dir." },
    { q: "Kann ich neben meinem Job teilnehmen?", a: "Ja. Die Ausbildung ist online und so gestaltet, dass du sie neben deinem Alltag machen kannst. Alle Live Calls werden aufgezeichnet." },
    ...(isBF ? [{
      q: "Wie funktioniert die Black Friday Aktion?",
      a: "Das Black Friday Angebot gilt vom 27. bis 30. November 2026. Bei Einmalzahlung (2.750 €) sparst du 350 € gegenüber dem Early Bird Preis. Die Einmalzahlung kannst du direkt über PayPal abschließen. Für die Ratenmodelle (3 × 960 € oder 6 × 500 €) schreib mir einfach auf Instagram, dann besprechen wir alles persönlich.",
    }] : []),
    { q: "Wie läuft die Anmeldung?", a: isBF
      ? "Für die Einmalzahlung kannst du direkt über den Button bezahlen. Für Ratenzahlung schreib mir einfach auf Instagram und wir klären alles Weitere persönlich."
      : "Schreib mir einfach auf Instagram. Wir klären alles Weitere persönlich und ich beantworte dir alle Fragen."
    },
    { q: "Wann startet die nächste Ausbildung?", a: "Der neue PACA Durchgang startet am 21. März 2027, zum astrologischen Neujahr. Ein richtig guter Zeitpunkt für einen Neuanfang." },
  ];
  return (
    <section className="py-28 md:py-40 px-6 sm:px-10" style={{ background: C.cream }}>
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <Kicker>Häufige Fragen</Kicker>
            <h2 style={{ fontFamily: "var(--font-heading)", color: C.dark, fontWeight: 400 }}
              className="text-[2.2rem] sm:text-[2.8rem]">FAQ</h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div>
            {items.map((item, i) => (
              <div key={i} style={{ borderBottom: `1px solid ${C.sand}` }}>
                <button onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex justify-between items-center py-7 text-left cursor-pointer">
                  <span style={{ fontFamily: "var(--font-body)", color: C.dark }}
                    className="font-medium text-[14px] pr-8">{item.q}</span>
                  <span style={{ fontFamily: "var(--font-heading)", color: C.lavender }}
                    className="shrink-0 text-xl font-light">{open === i ? "\u2212" : "+"}</span>
                </button>
                <div style={{ maxHeight: open === i ? "300px" : "0", overflow: "hidden", transition: "max-height 0.3s ease" }}>
                  <p style={{ fontFamily: "var(--font-body)", color: C.medium }}
                    className="pb-7 font-light leading-[1.8] text-[14px]">{item.a}</p>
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
  const isBF = useIsBlackFriday();
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      <img src="/cta.jpg" alt="" className="absolute inset-0 w-full h-full object-cover object-center" />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(44,40,37,0.88) 0%, rgba(44,40,37,0.70) 50%, rgba(44,40,37,0.50) 100%)" }} />
      <div className="relative z-10 w-full px-8 sm:px-16 py-24 md:py-32 max-w-3xl mx-auto text-center">
        <Reveal>
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.5)" }}
            className="font-light text-[15px] leading-[1.9] mb-10 max-w-xl mx-auto">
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
            Ich freu mich auf dich.
          </p>
          {isBF ? (
            <div>
              <CTAButton variant="lavender" large href={PAYPAL_EINMALZAHLUNG}>Jetzt Platz für 2.750 &euro; sichern</CTAButton>
              <div className="mt-4">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.4)" }}
                  className="text-[11px] tracking-widest uppercase hover:text-white transition-colors">
                  Oder Ratenzahlung anfragen</a>
              </div>
              <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.25)" }}
                className="mt-4 text-[11px] font-light tracking-wide">
                Black Friday bis 30. November &middot; Start 21. März 2027</p>
            </div>
          ) : (
            <div>
              <CTAButton variant="lavender" large href={INSTAGRAM_URL}>Ausbildung anfragen</CTAButton>
              <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.25)" }}
                className="mt-6 text-[11px] font-light tracking-wide">
                10 Module &middot; 10 Monate &middot; Start 21. März 2027</p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

// ─── STICKY MOBILE CTA ──────────────────────────────────────────────────────
function StickyMobileCTA() {
  const [show, setShow] = useState(false);
  const isBF = useIsBlackFriday();
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-4 pb-4 pt-2"
      style={{ background: "linear-gradient(to top, rgba(250,250,248,1) 70%, rgba(250,250,248,0))" }}>
      {isBF ? (
        <a href={PAYPAL_EINMALZAHLUNG} target="_blank" rel="noopener noreferrer"
          className="block w-full text-center py-4 text-[11px] tracking-[0.14em] uppercase font-medium"
          style={{ fontFamily: "var(--font-body)", background: C.lavender, color: C.white }}>
          Jetzt Platz für 2.750 &euro; sichern</a>
      ) : (
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
          className="block w-full text-center py-4 text-[11px] tracking-[0.14em] uppercase font-medium"
          style={{ fontFamily: "var(--font-body)", background: C.dark, color: C.bg }}>
          Ausbildung anfragen</a>
      )}
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-10 px-6" style={{ background: C.dark }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo light />
        <div className="flex items-center gap-8">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.4)" }}
            className="text-[11px] tracking-widest uppercase hover:text-white transition-colors">Instagram</a>
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,0.2)" }}
            className="text-[11px] tracking-widest uppercase">&copy; 2026 Miia Moon</p>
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
        <FuerWen />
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
      <StickyMobileCTA />
    </>
  );
}

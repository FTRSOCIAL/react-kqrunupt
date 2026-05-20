import React, { useState, useEffect, useRef } from "react";

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'DM Sans', sans-serif; background: #0E0E14; color: #F0EDE8; overflow-x: hidden; }
    a { text-decoration: none; color: inherit; }
    button { cursor: pointer; font-family: 'DM Sans', sans-serif; }
    input, textarea { font-family: 'DM Sans', sans-serif; }

    .serif { font-family: 'Cormorant Garamond', Georgia, serif; }

    .progress-bar {
      position: fixed; top: 0; left: 0; height: 2px;
      background: linear-gradient(90deg, #C9A96E, #E8C98A);
      z-index: 9999; transition: width 0.1s linear;
    }

    .noise {
      position: fixed; inset: 0; pointer-events: none; z-index: 9998; opacity: 0.02;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    .nav-link {
      color: rgba(240,237,232,0.6); font-size: 13px; font-weight: 400;
      letter-spacing: 0.02em; transition: color 0.2s; cursor: pointer; background: none; border: none; padding: 0;
    }
    .nav-link:hover { color: #C9A96E; }

    .btn-gold {
      background: #C9A96E; color: #0E0E14; font-weight: 600; font-size: 14px;
      padding: 12px 28px; border-radius: 8px; border: none; cursor: pointer;
      transition: all 0.2s; letter-spacing: 0.01em;
    }
    .btn-gold:hover { background: #E8C98A; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(201,169,110,0.3); }

    .btn-outline {
      background: transparent; color: #F0EDE8; font-weight: 500; font-size: 14px;
      padding: 12px 28px; border-radius: 8px; border: 1px solid rgba(240,237,232,0.2); cursor: pointer; transition: all 0.2s;
    }
    .btn-outline:hover { border-color: #C9A96E; color: #C9A96E; }

    .badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(201,169,110,0.08); border: 1px solid rgba(201,169,110,0.2);
      border-radius: 100px; padding: 6px 16px; font-size: 11px; font-weight: 500;
      color: #C9A96E; letter-spacing: 0.12em; text-transform: uppercase;
    }

    .card {
      background: #16161F; border: 1px solid rgba(201,169,110,0.15);
      border-radius: 16px; padding: 32px; transition: all 0.3s;
    }
    .card:hover { border-color: rgba(201,169,110,0.35); transform: translateY(-2px); box-shadow: 0 12px 40px rgba(0,0,0,0.3); }

    .tag {
      display: inline-block; background: rgba(201,169,110,0.1);
      border: 1px solid rgba(201,169,110,0.2); border-radius: 100px;
      padding: 4px 12px; font-size: 11px; color: #C9A96E;
    }

    .check-item { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 12px; }
    .check-circle {
      width: 18px; height: 18px; border-radius: 50%;
      background: rgba(201,169,110,0.15); display: flex; align-items: center;
      justify-content: center; flex-shrink: 0; margin-top: 1px;
    }

    .faq-item { border-bottom: 1px solid rgba(201,169,110,0.1); padding: 20px 0; cursor: pointer; }
    .faq-q { font-size: 15px; font-weight: 500; color: #F0EDE8; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
    .faq-a { font-size: 14px; color: rgba(240,237,232,0.5); line-height: 1.75; margin-top: 12px; overflow: hidden; transition: max-height 0.4s ease, opacity 0.3s ease; }

    .mobile-menu {
      position: fixed; inset: 0; background: #0E0E14; z-index: 200;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 32px;
    }
    .mobile-link {
      font-family: 'Cormorant Garamond', serif; font-size: 36px;
      color: #F0EDE8; transition: color 0.2s; cursor: pointer; background: none; border: none;
    }
    .mobile-link:hover { color: #C9A96E; }

    .floating-email {
      position: fixed; bottom: 24px; left: 24px; z-index: 90;
      background: #16161F; border: 1px solid rgba(201,169,110,0.15);
      border-radius: 100px; padding: 12px 20px;
      display: flex; align-items: center; gap: 10px;
      font-size: 13px; color: #F0EDE8; cursor: pointer;
      transition: all 0.3s; box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    }
    .floating-email:hover { border-color: #C9A96E; color: #C9A96E; }

    .scroll-top {
      position: fixed; bottom: 24px; right: 24px; z-index: 90;
      width: 44px; height: 44px; background: #C9A96E; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 16px rgba(201,169,110,0.3); border: none;
    }
    .scroll-top:hover { background: #E8C98A; transform: translateY(-2px); }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; }

    .section { padding: 100px 24px; max-width: 1100px; margin: 0 auto; }
    .section-full { padding: 100px 24px; width: 100%; }
    .inner { max-width: 1100px; margin: 0 auto; }

    .pricing-featured {
      border: 2px solid #C9A96E !important; position: relative; background: #1E1E2A !important;
    }
    .pricing-featured::before {
      content: 'MOST POPULAR'; position: absolute; top: -13px; left: 50%; transform: translateX(-50%);
      background: #C9A96E; color: #0E0E14; font-size: 10px; font-weight: 700;
      padding: 3px 12px; border-radius: 100px; letter-spacing: 0.1em; white-space: nowrap;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(36px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .fade-up { opacity: 0; }
    .fade-up.visible { animation: fadeUp 0.7s ease forwards; }

    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
    .pulse { animation: pulse 2s infinite; }

    @media (max-width: 768px) {
      .grid-2, .grid-3 { grid-template-columns: 1fr; }
      .hide-mobile { display: none !important; }
      .section { padding: 64px 20px; }
      .section-full { padding: 64px 20px; }
      .hero-h1 { font-size: 38px !important; }
      .stat-num { font-size: 36px !important; }
    }
  `}</style>
);

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useScrollY() {
  const [y, setY] = React.useState(0);
  React.useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ─── FADE UP WRAPPER ──────────────────────────────────────────────────────────
function FadeUp({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(36px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      ...style
    }}>
      {children}
    </div>
  );
}

// ─── SVG ICONS ────────────────────────────────────────────────────────────────
const ChevDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6"/>
  </svg>
);
const ChevUp = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 15l-6-6-6 6"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5"/>
  </svg>
);
const ArrowUp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E0E14" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 19V5M5 12l7-7 7 7"/>
  </svg>
);
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <path d="M22 6l-10 7L2 6"/>
  </svg>
);
const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="2" strokeLinecap="round">
    <path d="M3 12h18M3 6h18M3 18h18"/>
  </svg>
);
const XIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="2" strokeLinecap="round">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
);

// ─── SCROLL PROGRESS ──────────────────────────────────────────────────────────
function ScrollProgress() {
  const scrollY = useScrollY();
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    setProgress(total > 0 ? (scrollY / total) * 100 : 0);
  }, [scrollY]);
  return <div className="progress-bar" style={{ width: `${progress}%` }} />;
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const scrollY = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = scrollY > 60;

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    ["Services", "services"], ["Process", "process"],
    ["Work", "work"], ["Pricing", "pricing"], ["Contact", "contact"]
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 32px", height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(14,14,20,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,169,110,0.08)" : "none",
        transition: "all 0.3s"
      }}>
        <div style={{ cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="serif" style={{ fontSize: 20, fontWeight: 700, color: "#F0EDE8", letterSpacing: "0.05em" }}>ESTATO</div>
          <div style={{ fontSize: 9, letterSpacing: "0.35em", color: "#C9A96E", marginTop: -2, fontWeight: 500 }}>STUDIO</div>
        </div>

        <div className="hide-mobile" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {navLinks.map(([label, id]) => (
            <button key={id} className="nav-link" onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>

        <button className="btn-gold hide-mobile" style={{ padding: "10px 22px", fontSize: 13 }}
          onClick={() => scrollTo("contact")}>Book Free Audit →</button>

        <button onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "none" }}
          className="show-mobile">
          {menuOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={() => setMenuOpen(false)}
            style={{ position: "absolute", top: 20, right: 24, background: "none", border: "none", cursor: "pointer" }}>
            <XIcon />
          </button>
          {navLinks.map(([label, id]) => (
            <button key={id} className="mobile-link" onClick={() => scrollTo(id)}>{label}</button>
          ))}
          <button className="btn-gold" onClick={() => scrollTo("contact")}>Book Free Audit →</button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .show-mobile { display: block !important; }
        }
      `}</style>
    </>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden"
    }}>
      <div style={{ position: "absolute", top: "-10%", right: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,169,110,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,169,110,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.03) 1px, transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none" }} />

      <div style={{ maxWidth: 820, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <FadeUp delay={0}>
          <div className="badge" style={{ marginBottom: 32 }}>
            <span className="pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
            Now accepting clients in Brisbane & Australia
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="serif hero-h1" style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, color: "#F0EDE8", marginBottom: 24 }}>
            We Build Websites That Turn{" "}
            <span style={{ color: "#C9A96E", fontStyle: "italic" }}>Real Estate Visitors</span>{" "}
            Into Qualified Leads.
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p style={{ fontSize: 19, color: "rgba(240,237,232,0.6)", fontWeight: 300, lineHeight: 1.7, maxWidth: 620, margin: "0 auto 40px" }}>
            Most real estate agency websites look beautiful but convert terribly. We fix that — combining prestige design with proven lead generation strategy, built exclusively for real estate.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div style={{ display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap", marginBottom: 48, padding: "32px 0", borderTop: "1px solid rgba(201,169,110,0.1)", borderBottom: "1px solid rgba(201,169,110,0.1)" }}>
            {[["8–12×", "Average ROI on a new website"], ["48hrs", "To your first design concept"], ["100%", "Real estate focused"]].map(([num, label]) => (
              <div key={num} style={{ textAlign: "center" }}>
                <div className="serif stat-num" style={{ fontSize: 52, fontWeight: 700, color: "#C9A96E", lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: 12, color: "rgba(240,237,232,0.5)", marginTop: 6, maxWidth: 120 }}>{label}</div>
              </div>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.4}>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-gold" onClick={() => scrollTo("contact")}>Get Your Free Website Audit →</button>
            <button className="btn-outline" onClick={() => scrollTo("process")}>See how we work ↓</button>
          </div>
          <p style={{ fontSize: 12, color: "rgba(240,237,232,0.2)", marginTop: 20 }}>
            No lock-in contracts · Results-first approach · Brisbane based, Australia wide
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── PROBLEM ──────────────────────────────────────────────────────────────────
function Problem() {
  const problems = [
    { color: "#f87171", title: "No Clear Call to Action", body: "Visitors land on your homepage with no idea what to do next. No form, no lead magnet above the fold. They leave within 8 seconds — forever." },
    { color: "#fb923c", title: "Broken on Mobile", body: "Over 70% of property searches happen on mobile. If your site loads slowly or looks wrong on a phone, you're invisible to most potential clients." },
    { color: "#f87171", title: "Invisible on Google", body: "Without suburb-specific pages and technical SEO, your competitors outrank you for every Brisbane property search that matters." },
  ];

  return (
    <section style={{ background: "#16161F", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge" style={{ marginBottom: 20 }}>The Real Problem</div>
            <h2 className="serif" style={{ fontSize: 48, color: "#F0EDE8", lineHeight: 1.15 }}>
              Your Website Is Losing You{" "}
              <em style={{ color: "#C9A96E" }}>Leads Every Single Day.</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 16, maxWidth: 520, margin: "16px auto 0", lineHeight: 1.7 }}>
              Most real estate agency websites were built to look impressive — not to convert.
            </p>
          </div>
        </FadeUp>

        <div className="grid-3">
          {problems.map((p, i) => (
            <FadeUp key={i} delay={i * 0.12}>
              <div className="card" style={{ height: "100%" }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: `${p.color}20`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <span style={{ fontSize: 20 }}>⚠️</span>
                </div>
                <h3 className="serif" style={{ fontSize: 20, color: "#F0EDE8", marginBottom: 12 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(240,237,232,0.5)", lineHeight: 1.7 }}>{p.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <div style={{ textAlign: "center", marginTop: 64 }}>
            <p className="serif" style={{ fontSize: 26, fontStyle: "italic", color: "#F0EDE8" }}>
              "We built Estato Studio to solve exactly these problems — for real estate agencies, and nobody else."
            </p>
            <div style={{ width: 40, height: 2, background: "#C9A96E", margin: "16px auto 0" }} />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────
function Services() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const services = [
    {
      emoji: "🖥️", title: "Website Design & Development",
      body: "We design and build high-converting websites that look premium, load fast, and turn visitors into enquiries. Every site is built mobile-first, fully custom, and optimised for lead capture from day one.",
      includes: ["Custom design — no templates, no Squarespace", "Lead capture forms + Calendly integration", "Property listing integration ready", "WhatsApp & phone click tracking", "90+ Google PageSpeed score guaranteed", "30-day post-launch support included"],
      result: "Average result: 3–5× more monthly enquiries"
    },
    {
      emoji: "🔍", title: "SEO Optimisation",
      body: "We make sure your agency appears on Google when Brisbane property buyers and sellers search for your services. Suburb-specific pages, technical SEO, and content strategy that compounds over time.",
      includes: ["Full technical SEO audit", "Suburb-specific landing pages (Brisbane, Gold Coast, Byron Bay)", "Google Business Profile optimisation", "Core Web Vitals optimisation", "Monthly ranking reports", "Schema markup for real estate"],
      result: "Average result: Page 1 Google within 90 days"
    }
  ];

  return (
    <section id="services" style={{ background: "#0E0E14", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge" style={{ marginBottom: 20 }}>What We Do</div>
            <h2 className="serif" style={{ fontSize: 48, color: "#F0EDE8", lineHeight: 1.15 }}>
              Two Services. One Goal.{" "}
              <em style={{ color: "#C9A96E" }}>More Qualified Leads.</em>
            </h2>
          </div>
        </FadeUp>

        <div className="grid-2">
          {services.map((s, i) => (
            <FadeUp key={i} delay={i * 0.15}>
              <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 36, marginBottom: 20 }}>{s.emoji}</div>
                <h3 className="serif" style={{ fontSize: 24, color: "#F0EDE8", marginBottom: 14 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(240,237,232,0.5)", lineHeight: 1.75, marginBottom: 24 }}>{s.body}</p>
                <div style={{ flex: 1 }}>
                  {s.includes.map((item, j) => (
                    <div key={j} className="check-item">
                      <div className="check-circle"><CheckIcon /></div>
                      <span style={{ fontSize: 13, color: "rgba(240,237,232,0.7)" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 24, background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 100, padding: "8px 16px", display: "inline-block" }}>
                  <span style={{ fontSize: 12, color: "#C9A96E" }}>{s.result}</span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROCESS ──────────────────────────────────────────────────────────────────
function Process() {
  const steps = [
    { num: "01", title: "Free Website Audit", body: "We analyse your current website and show you exactly what's costing you leads. No charge, no obligation.", tag: "Day 0 — Free" },
    { num: "02", title: "Strategy Call", body: "A focused 30-minute call where we map your goals, target suburbs, and ideal client profile.", tag: "Day 1" },
    { num: "03", title: "Design Concept", body: "Within 48 hours you receive your homepage design concept — real design, not a wireframe.", tag: "Day 2–3" },
    { num: "04", title: "Build & Review", body: "We build the full website and send you a live preview link. Two rounds of revisions included.", tag: "Day 4–12" },
    { num: "05", title: "Launch & Handover", body: "We launch your site, connect your domain, set up Google Analytics, and hand you a simple update guide.", tag: "Day 14" },
  ];

  return (
    <section id="process" style={{ background: "#16161F", padding: "100px 24px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge" style={{ marginBottom: 20 }}>How We Work</div>
            <h2 className="serif" style={{ fontSize: 48, color: "#F0EDE8", lineHeight: 1.15 }}>
              From First Call to Live Website{" "}
              <em style={{ color: "#C9A96E" }}>in 14 Days.</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 16, lineHeight: 1.7 }}>
              A clear, fast process with no surprises — designed for busy real estate professionals.
            </p>
          </div>
        </FadeUp>

        {steps.map((step, i) => (
          <FadeUp key={i} delay={i * 0.1}>
            <div style={{ display: "flex", gap: 24, marginBottom: 40 }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: i === 0 ? "#C9A96E" : "#1E1E2A", border: "1px solid rgba(201,169,110,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span className="serif" style={{ fontSize: 15, fontWeight: 600, color: i === 0 ? "#0E0E14" : "#C9A96E" }}>{step.num}</span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{ width: 1, flex: 1, minHeight: 40, background: "linear-gradient(180deg, rgba(201,169,110,0.3) 0%, transparent 100%)", marginTop: 8 }} />
                )}
              </div>
              <div style={{ paddingTop: 8, paddingBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: "#F0EDE8" }}>{step.title}</h3>
                  <span className="tag">{step.tag}</span>
                </div>
                <p style={{ fontSize: 14, color: "rgba(240,237,232,0.5)", lineHeight: 1.7 }}>{step.body}</p>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

// ─── PORTFOLIO ────────────────────────────────────────────────────────────────
function Portfolio() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const projects = [
    { gradient: "linear-gradient(135deg, #0A1A3B 0%, #1a2d5a 100%)", badge: "Concept Redesign", title: "Prestige Agency Redesign — Brisbane", tags: ["Web Design", "Lead Optimisation", "Brisbane"], result: "Identified 9 critical conversion failures. Designed solution to 3–5× enquiry rate." },
    { gradient: "linear-gradient(135deg, #1a1a2e 0%, #2d2d4e 100%)", badge: "UI Concept", title: "Luxury Property Group — Gold Coast", tags: ["Web Design", "SEO Structure", "Gold Coast"], result: "Designed suburb-specific landing page system targeting 12 Gold Coast search terms." },
  ];

  return (
    <section id="work" style={{ background: "#0E0E14", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge" style={{ marginBottom: 20 }}>Our Work</div>
            <h2 className="serif" style={{ fontSize: 48, color: "#F0EDE8", lineHeight: 1.15 }}>
              Built for Real Estate.{" "}
              <em style={{ color: "#C9A96E" }}>Designed to Convert.</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 16, maxWidth: 500, margin: "16px auto 0", lineHeight: 1.7 }}>
              We're a new studio — which means you get senior-level work at launch pricing, and our complete focus on making your project our best one yet.
            </p>
          </div>
        </FadeUp>

        <div className="grid-2" style={{ marginBottom: 40 }}>
          {projects.map((p, i) => (
            <FadeUp key={i} delay={i * 0.15}>
              <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ height: 200, background: p.gradient, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <div style={{ position: "absolute", top: 12, left: 12 }}>
                    <span style={{ background: "#C9A96E", color: "#0E0E14", fontSize: 10, fontWeight: 700, padding: "4px 12px", borderRadius: 100 }}>{p.badge}</span>
                  </div>
                  <span className="serif" style={{ fontSize: 15, color: "rgba(255,255,255,0.3)", fontStyle: "italic" }}>estato.studio</span>
                </div>
                <div style={{ padding: 24 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: "#F0EDE8", marginBottom: 10 }}>{p.title}</h3>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                    {p.tags.map(t => <span key={t} className="tag" style={{ fontSize: 10 }}>{t}</span>)}
                  </div>
                  <p style={{ fontSize: 13, color: "#C9A96E", opacity: 0.8 }}>{p.result}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.2}>
          <div style={{ background: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 20, padding: "40px 32px", textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
            <h3 className="serif" style={{ fontSize: 26, color: "#F0EDE8", marginBottom: 12 }}>Want to be our first paid client?</h3>
            <p style={{ color: "rgba(240,237,232,0.5)", fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
              We're offering our first 3 clients a heavily discounted launch rate in exchange for a testimonial and case study.
            </p>
            <button className="btn-gold" onClick={() => scrollTo("contact")}>Claim a Launch Spot →</button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── PRICING ──────────────────────────────────────────────────────────────────
function Pricing() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const plans = [
    {
      name: "STARTER", price: "AUD $1,500", period: "one-time", featured: false,
      desc: "A clean, fast, mobile-optimised website for agencies just getting started online.",
      includes: ["5-page custom website", "Lead capture contact form", "Calendly booking integration", "Google Analytics setup", "Mobile optimised", "30-day support"],
      cta: "Get Started →"
    },
    {
      name: "GROWTH", price: "AUD $2,800", period: "one-time", featured: true,
      desc: "The complete solution — a high-converting website built to dominate your local market.",
      includes: ["Everything in Starter", "Up to 10 pages + suburb landing pages", "Exit-intent lead capture popup", "WhatsApp floating button", "HubSpot CRM integration", "Basic SEO for 3 suburbs", "60-day support", "Free competitor audit"],
      cta: "Book a Strategy Call →"
    },
    {
      name: "SEO ADD-ON", price: "AUD $800", period: "/month", featured: false,
      desc: "Ongoing SEO to rank on Google when Brisbane buyers and sellers search for your services.",
      includes: ["Monthly suburb page creation", "Google Business optimisation", "Technical SEO monitoring", "Competitor ranking analysis", "Monthly report & call", "Cancel anytime — no lock-in"],
      cta: "Add SEO →"
    }
  ];

  return (
    <section id="pricing" style={{ background: "#16161F", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge" style={{ marginBottom: 20 }}>Investment</div>
            <h2 className="serif" style={{ fontSize: 48, color: "#F0EDE8", lineHeight: 1.15 }}>
              Transparent Pricing.{" "}
              <em style={{ color: "#C9A96E" }}>No Surprises.</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 16, lineHeight: 1.7 }}>
              We show our pricing upfront — because real estate professionals deserve a partner, not a sales pitch.
            </p>
          </div>
        </FadeUp>

        <div className="grid-3">
          {plans.map((plan, i) => (
            <FadeUp key={i} delay={i * 0.12}>
              <div className={`card ${plan.featured ? "pricing-featured" : ""}`} style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div className="tag" style={{ marginBottom: 16, alignSelf: "flex-start" }}>{plan.name}</div>
                <div>
                  <span className="serif" style={{ fontSize: 38, fontWeight: 700, color: plan.featured ? "#C9A96E" : "#F0EDE8" }}>{plan.price}</span>
                  <span style={{ fontSize: 13, color: "rgba(240,237,232,0.4)", marginLeft: 4 }}>{plan.period}</span>
                </div>
                <p style={{ fontSize: 13, color: "rgba(240,237,232,0.5)", margin: "16px 0 24px", lineHeight: 1.7 }}>{plan.desc}</p>
                <div style={{ flex: 1, borderTop: "1px solid rgba(201,169,110,0.1)", paddingTop: 20 }}>
                  {plan.includes.map((item, j) => (
                    <div key={j} className="check-item">
                      <div className="check-circle"><CheckIcon /></div>
                      <span style={{ fontSize: 13, color: "rgba(240,237,232,0.7)" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => scrollTo("contact")}
                  className={plan.featured ? "btn-gold" : "btn-outline"}
                  style={{ marginTop: 28, width: "100%" }}>
                  {plan.cta}
                </button>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <div style={{ background: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 14, padding: "20px 28px", maxWidth: 600, margin: "40px auto 0", textAlign: "center" }}>
            <p style={{ color: "#F0EDE8", fontSize: 14 }}>
              🚀 <strong>Launch offer</strong> — first 3 clients receive 40% off any package.{" "}
              <span style={{ color: "#C9A96E" }}>2 spots remaining.</span>
            </p>
            <p style={{ color: "rgba(240,237,232,0.4)", fontSize: 12, marginTop: 6 }}>
              In exchange for a testimonial and permission to use the project as a case study.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    ["Do you work with agencies outside Brisbane?", "Yes — we work with agencies anywhere in Australia remotely. Brisbane is our home base but we've designed this service to work 100% online. All calls are via Zoom, all files shared digitally."],
    ["How long does a website take to build?", "14 days from strategy call to launch for a standard project. We move fast because a better website means more leads for you every day it's delayed."],
    ["What if I don't have photos or content ready?", "We handle it. We write all website copy as part of every package, and source professional photography that fits your brand. You just review and approve."],
    ["Do I own the website after it's built?", "100%. You own every file, every line of code, and hosting is in your name. We hand over everything at project end. No platform lock-in, ever."],
    ["What results can I realistically expect?", "Most agencies see their first new enquiry from the new site within the first week of launch. Within 3 months, with our SEO add-on, most clients generate 8–15 qualified leads per month from organic search alone."],
    ["Why choose Estato over a larger agency?", "Because we do one thing — real estate websites. We know the Brisbane property market, buyer psychology, suburb search terms, and the conversion triggers specific to real estate. That focus is your advantage."],
  ];

  return (
    <section style={{ background: "#0E0E14", padding: "100px 24px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="badge" style={{ marginBottom: 20 }}>FAQ</div>
            <h2 className="serif" style={{ fontSize: 48, color: "#F0EDE8" }}>Questions We Get Asked.</h2>
          </div>
        </FadeUp>

        {faqs.map(([q, a], i) => (
          <FadeUp key={i} delay={i * 0.06}>
            <div className="faq-item" onClick={() => setOpen(open === i ? null : i)}>
              <div className="faq-q">
                <span>{q}</span>
                <span style={{ color: "#C9A96E", flexShrink: 0 }}>
                  {open === i ? <ChevUp /> : <ChevDown />}
                </span>
              </div>
              <div className="faq-a" style={{ maxHeight: open === i ? 200 : 0, opacity: open === i ? 1 : 0 }}>{a}</div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", agency: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  const inputStyle = {
    width: "100%", padding: "14px 16px", borderRadius: 10,
    border: "1px solid rgba(201,169,110,0.15)", background: "rgba(201,169,110,0.04)",
    color: "#F0EDE8", fontSize: 14, outline: "none", transition: "border-color 0.2s"
  };

  return (
    <section id="contact" style={{ background: "#16161F", padding: "100px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge" style={{ marginBottom: 20 }}>Let's Talk</div>
            <h2 className="serif" style={{ fontSize: 52, color: "#F0EDE8", lineHeight: 1.1 }}>
              Ready to Turn Your Website Into{" "}
              <em style={{ color: "#C9A96E" }}>Your Best Agent?</em>
            </h2>
            <p style={{ color: "rgba(240,237,232,0.5)", marginTop: 20, maxWidth: 520, margin: "20px auto 0", lineHeight: 1.7 }}>
              Book a free 30-minute call. We'll audit your current website live and show you exactly what's costing you leads. No pitch, no pressure.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div style={{ background: "#1E1E2A", border: "1px solid rgba(201,169,110,0.15)", borderRadius: 24, padding: "48px 40px", maxWidth: 600, margin: "0 auto" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(201,169,110,0.1)", border: "1px solid #C9A96E", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 28 }}>
                  ✓
                </div>
                <h3 className="serif" style={{ fontSize: 28, color: "#F0EDE8", marginBottom: 12 }}>Message Received!</h3>
                <p style={{ color: "rgba(240,237,232,0.5)", fontSize: 14, lineHeight: 1.7 }}>
                  We'll review your website and reply within 24 hours with your personalised audit.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[["Your full name", "name", "text"], ["Agency name", "agency", "text"], ["Email address", "email", "email"]].map(([placeholder, field, type]) => (
                  <input key={field} type={type} placeholder={placeholder} required
                    value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = "#C9A96E"}
                    onBlur={e => e.target.style.borderColor = "rgba(201,169,110,0.15)"}
                  />
                ))}
                <textarea placeholder="Tell us about your current website and goals (optional)"
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={e => e.target.style.borderColor = "#C9A96E"}
                  onBlur={e => e.target.style.borderColor = "rgba(201,169,110,0.15)"}
                />
                <button type="submit" className="btn-gold" style={{ width: "100%", padding: "16px", fontSize: 15, marginTop: 8 }}>
                  {loading ? "Sending..." : "Book My Free Audit Call →"}
                </button>
                <p style={{ textAlign: "center", fontSize: 12, color: "rgba(240,237,232,0.2)" }}>
                  Free 30-min call · No obligation · Reply within 24 hours
                </p>
              </form>
            )}
          </div>
        </FadeUp>

        <FadeUp delay={0.25}>
          <div style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap", marginTop: 48 }}>
            {["Free 30-min audit", "No lock-in contracts", "Brisbane based", "Real estate specialists"].map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <CheckIcon />
                <span style={{ fontSize: 13, color: "rgba(240,237,232,0.4)" }}>{t}</span>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ background: "#0E0E14", borderTop: "1px solid rgba(201,169,110,0.08)", padding: "64px 24px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, paddingBottom: 48, borderBottom: "1px solid rgba(201,169,110,0.08)" }}>
          <div>
            <div className="serif" style={{ fontSize: 20, fontWeight: 700, color: "#F0EDE8", letterSpacing: "0.05em" }}>ESTATO</div>
            <div style={{ fontSize: 9, letterSpacing: "0.35em", color: "#C9A96E", marginTop: -2, fontWeight: 500, marginBottom: 16 }}>STUDIO</div>
            <p style={{ fontSize: 13, color: "rgba(240,237,232,0.4)", lineHeight: 1.7, maxWidth: 240 }}>
              We build high-converting websites and SEO strategies for real estate agencies across Australia. Based in Brisbane.
            </p>
          </div>

          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.15em", color: "rgba(240,237,232,0.2)", marginBottom: 20, textTransform: "uppercase" }}>Services</div>
            {["Website Design", "SEO Optimisation", "Free Website Audit", "Launch Pricing"].map(s => (
              <div key={s} onClick={() => scrollTo("services")}
                style={{ fontSize: 13, color: "rgba(240,237,232,0.4)", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onMouseOver={e => e.target.style.color = "#C9A96E"}
                onMouseOut={e => e.target.style.color = "rgba(240,237,232,0.4)"}>{s}</div>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.15em", color: "rgba(240,237,232,0.2)", marginBottom: 20, textTransform: "uppercase" }}>Get In Touch</div>
            <a href="mailto:hello@estato.studio" style={{ fontSize: 14, color: "#C9A96E", display: "block", marginBottom: 8 }}>hello@estato.studio</a>
            <p style={{ fontSize: 12, color: "rgba(240,237,232,0.25)", lineHeight: 1.7 }}>Brisbane, Queensland, Australia<br />Working remotely Australia-wide</p>
            <button className="btn-gold" style={{ marginTop: 20, padding: "10px 20px", fontSize: 13 }} onClick={() => scrollTo("contact")}>Book Free Call →</button>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 24, flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "rgba(240,237,232,0.15)" }}>© 2026 Estato Studio. All rights reserved. Brisbane, Australia.</p>
          <p style={{ fontSize: 12, color: "rgba(240,237,232,0.15)" }}>Privacy Policy · Terms</p>
        </div>
      </div>
    </footer>
  );
}

// ─── FLOATING ELEMENTS ────────────────────────────────────────────────────────
function FloatingElements() {
  const scrollY = useScrollY();
  const [showEmail, setShowEmail] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowEmail(true), 20000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {showEmail && !dismissed && (
        <div className="floating-email">
          <MailIcon />
          <a href="mailto:hello@estato.studio" style={{ color: "inherit" }}>hello@estato.studio</a>
          <button onClick={() => setDismissed(true)}
            style={{ background: "rgba(201,169,110,0.1)", border: "none", color: "rgba(240,237,232,0.5)", borderRadius: "50%", width: 18, height: 18, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>
      )}
      {scrollY > 400 && (
        <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUp />
        </button>
      )}
    </>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <GlobalStyles />
      <div className="noise" />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Process />
        <Portfolio />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingElements />
    </>
  );
}
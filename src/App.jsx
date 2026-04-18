import { useState, useEffect, useRef } from "react";

const skills = [
  { cat: "// Backend", items: ["Python", "Django", "REST APIs", "SQL", "PostgreSQL", "System Design"] },
  { cat: "// Frontend", items: ["HTML", "CSS", "JavaScript", "React (learning)"] },
  { cat: "// Electrical", items: ["Installation", "Fault Diagnosis", "TRIAC / Power", "IoT Sensors"] },
  { cat: "// Tools & Infra", items: ["Git & GitHub", "Linux", "API Design", "Project Supervision"] },
];

const projects = [
  {
    status: "live",
    title: "Supermarket & Grocery API",
    desc: "A smart location-based API helping users discover nearby supermarkets and unique products across Lagos and Abuja. Designed for scalability with real-world Nigerian market data.",
    tags: ["Python", "Django", "REST API", "PostgreSQL"],
    link: "https://github.com/Codewith-Mhe",
    num: "01",
  },
  {
    status: "live",
    title: "Movie Streaming API",
    desc: "A fully functional REST API for managing movies, users, and streaming operations. Features role-based access control, efficient data handling, and clean endpoint architecture.",
    tags: ["Django", "REST API", "Auth", "SQL"],
    link: "https://github.com/Codewith-Mhe",
    num: "02",
  },
  {
    status: "dev",
    title: "Developer API Platform",
    desc: "Building Nigeria's merchant data layer — a platform giving developers structured access to supermarket, product, and location data across major Nigerian cities.",
    tags: ["Python", "Django", "API Keys", "Docs"],
    link: "https://github.com/Codewith-Mhe",
    num: "03",
  },
];

const timeline = [
  { year: "2018", title: "Electrical Supervisor", sub: "Began supervising residential & construction electrical projects across Nigeria", badge: "Hardware" },
  { year: "2021", title: "Started Python & Django", sub: "Transitioned into backend development — APIs, databases, system design", badge: "Software" },
  { year: "2023", title: "Supermarket & Grocery API", sub: "Shipped first production API serving location-based data for Lagos & Abuja", badge: "Launch" },
  { year: "2024", title: "Movie Streaming API", sub: "Built full REST API with auth, user management, and streaming operations", badge: "Launch" },
  { year: "Now", title: "Developer API Platform", sub: "Building Nigeria's merchant data infrastructure for developers", badge: "In Progress" },
];

const services = [
  { num: "01", title: "Backend API Development", desc: "End-to-end REST API design and development using Python and Django. Scalable, well-documented, production-ready." },
  { num: "02", title: "Database Architecture", desc: "Schema design, query optimization, and data modeling in SQL and PostgreSQL — built for performance from day one." },
  { num: "03", title: "Electrical Engineering", desc: "Supervision of residential and commercial electrical projects — wiring, installation, diagnostics, safety compliance." },
  { num: "04", title: "Hardware × Software", desc: "Bridging embedded systems thinking with backend API design — useful for projects at the edge of physical and cloud." },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`
    }}>
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["about", "skills", "projects", "timeline", "services"];

  const t = dark ? {
    bg: "#080808", bg2: "#111", bg3: "#181818", bg4: "#1f1f1f",
    text: "#f2f2f2", muted: "#777", faint: "#444",
    border: "#222", accent: "#4f8ef7", accentDim: "#4f8ef720",
    tag: "#1a1a1a", tagText: "#888",
  } : {
    bg: "#f8f7f4", bg2: "#fff", bg3: "#f2f1ee", bg4: "#eae9e5",
    text: "#0f0f0f", muted: "#666", faint: "#ccc",
    border: "#e8e8e8", accent: "#2563eb", accentDim: "#2563eb15",
    tag: "#efefef", tagText: "#666",
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'DM Sans', sans-serif; background: ${t.bg}; color: ${t.text}; }
    ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${t.bg}; } ::-webkit-scrollbar-thumb { background: ${t.faint}; border-radius: 2px; }
    a { color: inherit; text-decoration: none; }
    ::selection { background: ${t.accent}30; }
  `;

  return (
    <>
      <style>{css}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 2rem", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrollY > 40 ? (dark ? "rgba(8,8,8,0.92)" : "rgba(248,247,244,0.92)") : "transparent",
        backdropFilter: scrollY > 40 ? "blur(16px)" : "none",
        borderBottom: scrollY > 40 ? `1px solid ${t.border}` : "none",
        transition: "all 0.3s ease",
      }}>
        <div style={{ fontFamily: "Syne", fontSize: "1.3rem", fontWeight: 800, letterSpacing: "-0.03em" }}>
          <span style={{ color: t.accent }}>JO</span><span style={{ color: t.muted }}>.</span>
        </div>
        <div style={{ display: "flex", gap: "1.75rem", alignItems: "center" }}>
          {navLinks.map(l => (
            <a key={l} href={`#${l}`} style={{ fontSize: "0.82rem", color: t.muted, textTransform: "capitalize", letterSpacing: "0.02em", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = t.text} onMouseLeave={e => e.target.style.color = t.muted}>
              {l}
            </a>
          ))}
          <a href="https://github.com/Codewith-Mhe" target="_blank" rel="noreferrer"
            style={{ fontSize: "0.82rem", color: t.muted, transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = t.text} onMouseLeave={e => e.target.style.color = t.muted}>
            GitHub ↗
          </a>
          <button onClick={() => setDark(!dark)} style={{
            background: t.bg3, border: `1px solid ${t.border}`, color: t.muted,
            padding: "0.3rem 0.75rem", borderRadius: 6, cursor: "pointer", fontSize: "0.78rem", fontFamily: "DM Sans",
          }}>
            {dark ? "☀ Light" : "◑ Dark"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "9rem 2rem 5rem", maxWidth: 960, margin: "0 auto", position: "relative" }}>
        {/* decorative grid */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 420, height: 420, opacity: dark ? 0.035 : 0.06, backgroundImage: `linear-gradient(${t.accent} 1px, transparent 1px), linear-gradient(90deg, ${t.accent} 1px, transparent 1px)`, backgroundSize: "40px 40px", maskImage: "radial-gradient(ellipse at 80% 40%, black 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: t.accentDim, border: `1px solid ${t.accent}30`, borderRadius: 20, padding: "0.3rem 0.9rem", marginBottom: "1.75rem", width: "fit-content" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 2s infinite" }} />
          <span style={{ fontSize: "0.78rem", color: t.accent, fontWeight: 500 }}>Available for work · Lagos, Nigeria</span>
        </div>
        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>

        <h1 style={{ fontFamily: "Syne", fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", marginBottom: "1.5rem" }}>
          Engineering Systems<br />
          <span style={{ color: t.accent }}>From Circuits</span><br />
          to Cloud.
        </h1>

        <p style={{ fontSize: "1.05rem", color: t.muted, maxWidth: 560, lineHeight: 1.75, marginBottom: "2.5rem" }}>
          <strong style={{ color: t.text, fontWeight: 500 }}>Joshua Olanrewaju</strong> — Electrical Engineer turned Backend Developer. I build production-ready APIs and supervise real electrical projects across Nigeria.
        </p>

        <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginBottom: "4rem" }}>
          <a href="#projects" style={{ background: t.accent, color: "#fff", padding: "0.75rem 1.6rem", borderRadius: 8, fontSize: "0.9rem", fontWeight: 500, transition: "opacity 0.2s" }}
            onMouseEnter={e => e.target.style.opacity = "0.85"} onMouseLeave={e => e.target.style.opacity = "1"}>
            View Projects →
          </a>
          <a href="https://github.com/Codewith-Mhe" target="_blank" rel="noreferrer"
            style={{ background: "none", color: t.text, border: `1px solid ${t.border}`, padding: "0.75rem 1.6rem", borderRadius: 8, fontSize: "0.9rem", transition: "border-color 0.2s" }}
            onMouseEnter={e => e.target.style.borderColor = t.muted} onMouseLeave={e => e.target.style.borderColor = t.border}>
            GitHub ↗
          </a>
          <a href="mailto:joshuasundayola@gmail.com"
            style={{ background: "none", color: t.muted, border: `1px solid ${t.border}`, padding: "0.75rem 1.6rem", borderRadius: 8, fontSize: "0.9rem", transition: "border-color 0.2s" }}
            onMouseEnter={e => e.target.style.borderColor = t.muted} onMouseLeave={e => e.target.style.borderColor = t.border}>
            Email Me
          </a>
        </div>

        <div style={{ display: "flex", gap: "3rem", paddingTop: "2.5rem", borderTop: `1px solid ${t.border}`, flexWrap: "wrap" }}>
          {[["3+", "Live Projects"], ["5+", "Years Engineering"], ["2", "Active Roles"], ["∞", "Problems to Solve"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "Syne", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.04em", color: t.text }}>{n}</div>
              <div style={{ fontSize: "0.78rem", color: t.muted, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "7rem 2rem", maxWidth: 960, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ fontSize: "0.72rem", color: t.accent, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.75rem" }}>01 — Who I Am</div>
          <h2 style={{ fontFamily: "Syne", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "2rem" }}>About Joshua Olanrewaju</h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          <FadeIn delay={0.1}>
            <p style={{ color: t.muted, lineHeight: 1.85, fontSize: "0.97rem" }}>
              I operate at the intersection of <strong style={{ color: t.text, fontWeight: 500 }}>electrical engineering</strong> and <strong style={{ color: t.text, fontWeight: 500 }}>backend software development</strong> — a rare combination that shapes how I approach every system I build.
            </p>
            <p style={{ color: t.muted, lineHeight: 1.85, fontSize: "0.97rem", marginTop: "1.25rem" }}>
              My engineering foundation comes from hands-on work: supervising residential and construction electrical projects, handling wiring, diagnostics, and system optimization with real stakes.
            </p>
            <p style={{ color: t.muted, lineHeight: 1.85, fontSize: "0.97rem", marginTop: "1.25rem" }}>
              On the software side, I build <strong style={{ color: t.text, fontWeight: 500 }}>production-ready APIs</strong> using Python and Django — solving real problems in Nigeria, from location-based supermarket discovery to scalable data platforms.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { icon: "⚡", title: "Electrical Supervisor", sub: "Residential & Construction · Wiring · Diagnostics · Safety" },
                { icon: "🛠", title: "Backend Developer", sub: "Python · Django · REST APIs · SQL · System Design" },
                { icon: "📍", title: "Based in Lagos, Nigeria", sub: "Building solutions for the Nigerian market & beyond" },
              ].map(({ icon, title, sub }) => (
                <div key={title} style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 12, padding: "1.25rem 1.4rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{ fontSize: "1.4rem", lineHeight: 1 }}>{icon}</div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: "0.95rem", marginBottom: "0.3rem" }}>{title}</div>
                    <div style={{ fontSize: "0.82rem", color: t.muted, lineHeight: 1.6 }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "7rem 2rem", background: t.bg2, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ fontSize: "0.72rem", color: t.accent, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.75rem" }}>02 — Technical Stack</div>
            <h2 style={{ fontFamily: "Syne", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "2.5rem" }}>Skills & Tools</h2>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem" }}>
            {skills.map(({ cat, items }, i) => (
              <FadeIn key={cat} delay={i * 0.08}>
                <div style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 12, padding: "1.4rem" }}>
                  <div style={{ fontFamily: "monospace", fontSize: "0.75rem", color: t.accent, marginBottom: "1rem", letterSpacing: "0.05em" }}>{cat}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {items.map(s => (
                      <span key={s} style={{ background: t.tag, color: t.tagText, fontSize: "0.78rem", padding: "0.25rem 0.65rem", borderRadius: 5, border: `1px solid ${t.border}` }}>{s}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Proficiency bars */}
          <FadeIn delay={0.3}>
            <div style={{ marginTop: "3rem", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 12, padding: "1.75rem" }}>
              <div style={{ fontSize: "0.75rem", color: t.muted, marginBottom: "1.5rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Core Proficiencies</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[["Python & Django", 88], ["REST API Design", 85], ["SQL / PostgreSQL", 80], ["Electrical Engineering", 90], ["System Design", 75]].map(([label, pct]) => (
                  <div key={label}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                      <span style={{ fontSize: "0.85rem", color: t.text }}>{label}</span>
                      <span style={{ fontSize: "0.8rem", color: t.muted }}>{pct}%</span>
                    </div>
                    <div style={{ height: 5, background: t.bg3, borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${t.accent}, ${t.accent}99)`, borderRadius: 3 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "7rem 2rem", maxWidth: 960, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ fontSize: "0.72rem", color: t.accent, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.75rem" }}>03 — Selected Work</div>
          <h2 style={{ fontFamily: "Syne", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "2.5rem" }}>Projects Built</h2>
        </FadeIn>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {projects.map((p, i) => (
            <FadeIn key={p.num} delay={i * 0.1}>
              <div style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 14, padding: "1.75rem 2rem", display: "grid", gridTemplateColumns: "64px 1fr auto", gap: "1.5rem", alignItems: "center", transition: "border-color 0.25s", cursor: "default" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = t.accent + "60"}
                onMouseLeave={e => e.currentTarget.style.borderColor = t.border}>
                <div style={{ fontFamily: "Syne", fontSize: "2.2rem", fontWeight: 800, color: t.faint, letterSpacing: "-0.05em", lineHeight: 1 }}>{p.num}</div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                    <span style={{ fontFamily: "Syne", fontSize: "1.05rem", fontWeight: 700 }}>{p.title}</span>
                    <span style={{ fontSize: "0.72rem", padding: "0.2rem 0.55rem", borderRadius: 20, fontWeight: 500, ...(p.status === "live" ? { background: "#05261699", color: "#4ade80", border: "1px solid #16532444" } : { background: t.bg3, color: t.muted, border: `1px solid ${t.border}` }) }}>
                      {p.status === "live" ? "● Live" : "◌ In Dev"}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.87rem", color: t.muted, lineHeight: 1.7, marginBottom: "0.85rem" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {p.tags.map(tag => <span key={tag} style={{ background: t.tag, color: t.tagText, fontSize: "0.75rem", padding: "0.2rem 0.6rem", borderRadius: 4, border: `1px solid ${t.border}` }}>{tag}</span>)}
                  </div>
                </div>
                <a href={p.link} target="_blank" rel="noreferrer" style={{ color: t.muted, fontSize: "1.2rem", transition: "color 0.2s", padding: "0.5rem" }}
                  onMouseEnter={e => e.currentTarget.style.color = t.accent}
                  onMouseLeave={e => e.currentTarget.style.color = t.muted}>↗</a>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section id="timeline" style={{ padding: "7rem 2rem", background: t.bg2, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ fontSize: "0.72rem", color: t.accent, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.75rem" }}>04 — Engineering Journey</div>
            <h2 style={{ fontFamily: "Syne", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "3rem" }}>Career Timeline</h2>
          </FadeIn>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {timeline.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.1}>
                <div style={{ display: "grid", gridTemplateColumns: "90px 1px 1fr", gap: "0 1.75rem", paddingBottom: i < timeline.length - 1 ? "2.5rem" : 0 }}>
                  <div style={{ fontFamily: "monospace", fontSize: "0.8rem", color: t.accent, paddingTop: "0.2rem", textAlign: "right", fontWeight: 600 }}>{item.year}</div>
                  <div style={{ background: t.border, position: "relative" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: t.accent, position: "absolute", top: "0.15rem", left: "50%", transform: "translateX(-50%)", boxShadow: `0 0 0 3px ${t.bg2}, 0 0 0 4px ${t.accent}40` }} />
                  </div>
                  <div style={{ paddingTop: "0.05rem" }}>
                    <div style={{ fontWeight: 600, fontSize: "0.97rem", marginBottom: "0.3rem" }}>{item.title}</div>
                    <div style={{ fontSize: "0.83rem", color: t.muted, marginBottom: "0.6rem", lineHeight: 1.6 }}>{item.sub}</div>
                    <span style={{ fontSize: "0.73rem", padding: "0.2rem 0.6rem", borderRadius: 4, background: t.bg, border: `1px solid ${t.border}`, color: t.muted }}>{item.badge}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "7rem 2rem", maxWidth: 960, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ fontSize: "0.72rem", color: t.accent, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600, marginBottom: "0.75rem" }}>05 — Services</div>
          <h2 style={{ fontFamily: "Syne", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "2.5rem" }}>What I Bring</h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
          {services.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.08}>
              <div style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 12, padding: "1.6rem", height: "100%", transition: "border-color 0.25s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = t.accent + "50"}
                onMouseLeave={e => e.currentTarget.style.borderColor = t.border}>
                <div style={{ fontFamily: "monospace", fontSize: "0.75rem", color: t.accent, marginBottom: "0.9rem" }}>{s.num}</div>
                <div style={{ fontFamily: "Syne", fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>{s.title}</div>
                <p style={{ fontSize: "0.85rem", color: t.muted, lineHeight: 1.75 }}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <section style={{ padding: "5rem 2rem", background: t.accent, textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Syne", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", marginBottom: "1rem" }}>Let's build something impactful.</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: "2rem", fontSize: "1rem" }}>Open to freelance backend projects and electrical engineering work across Nigeria.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <a href="mailto:joshuasundayola@gmail.com" style={{ background: "#fff", color: t.accent, padding: "0.8rem 1.75rem", borderRadius: 8, fontWeight: 600, fontSize: "0.9rem" }}>
              Get In Touch →
            </a>
            <a href="https://github.com/Codewith-Mhe" target="_blank" rel="noreferrer" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "0.8rem 1.75rem", borderRadius: 8, fontWeight: 500, fontSize: "0.9rem", border: "1px solid rgba(255,255,255,0.3)" }}>
              View GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: t.bg, borderTop: `1px solid ${t.border}`, padding: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: "0.95rem" }}>
          <span style={{ color: t.accent }}>JO</span><span style={{ color: t.muted }}>.</span>
          <span style={{ color: t.muted, fontWeight: 400, fontFamily: "DM Sans", fontSize: "0.82rem", marginLeft: "1rem" }}>© {new Date().getFullYear()} Joshua Olanrewaju</span>
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {[["Email", "mailto:joshuasundayola@gmail.com"], ["GitHub", "https://github.com/Codewith-Mhe"], ["LinkedIn", "https://www.linkedin.com/in/olanrewaju-joshua-0288b0153/"]].map(([label, href]) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : "_self"} rel="noreferrer"
              style={{ fontSize: "0.82rem", color: t.muted, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = t.text}
              onMouseLeave={e => e.target.style.color = t.muted}>
              {label}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}

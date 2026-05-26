import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/shared/Hero";
import FeatureCard from "@/components/shared/FeatureCard";
import { Link } from "react-router-dom";
import { PenSquare, Mail, Sparkles, ArrowRight, Users, Zap, Shield } from "lucide-react";

const CATEGORIES = ["Startups", "Agencies", "Creators", "Students", "Freelancers", "Enterprises"];

function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--canvas)" }}>
      <Navbar />
      <Hero />

      {/* Trusted by */}
      <section style={{ borderTop: "1px solid var(--canvas-border)", borderBottom: "1px solid var(--canvas-border)", padding: "28px 28px", background: "var(--canvas-2)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
          <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-4)", flexShrink: 0 }}>
            Trusted by
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", flex: 1 }}>
            {CATEGORIES.map(c => (
              <span key={c} className="pill pill-ink">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "88px 28px" }}>
        <div style={{ marginBottom: 56 }}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.025em",
            maxWidth: 520, lineHeight: 1.05,
          }}>
            One platform, every content need.
          </h2>
          <p style={{ color: "var(--ink-3)", fontSize: "0.95rem", marginTop: 14, maxWidth: 460, lineHeight: 1.7 }}>
            From long-form articles to concise captions — DraftMind adapts to every format, tone, and audience.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: 20 }}>
          <FeatureCard
            icon={<div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--canvas-3)", border: "1px solid var(--canvas-border)", display: "flex", alignItems: "center", justifyContent: "center" }}><PenSquare style={{ width: 15, height: 15, color: "var(--ink-2)" }} /></div>}
            title="Blog & Article Generation"
            description="SEO-optimised long-form content with structured headings, clear narrative flow, and consistent brand voice."
          />
          <FeatureCard
            icon={<div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--gold-bg)", border: "1px solid var(--gold-border)", display: "flex", alignItems: "center", justifyContent: "center" }}><Sparkles style={{ width: 15, height: 15, color: "var(--gold)" }} /></div>}
            title="Social Media Captions"
            description="Platform-native copy for Instagram, LinkedIn, and X — crafted for engagement with the right tone and length."
          />
          <FeatureCard
            icon={<div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--canvas-3)", border: "1px solid var(--canvas-border)", display: "flex", alignItems: "center", justifyContent: "center" }}><Mail style={{ width: 15, height: 15, color: "var(--ink-2)" }} /></div>}
            title="Professional Email Drafts"
            description="Polished, context-aware emails — from cold outreach to follow-ups — that communicate clearly and professionally."
          />
        </div>
      </section>

      {/* Metrics strip */}
      <section style={{ background: "var(--canvas-2)", borderTop: "1px solid var(--canvas-border)", borderBottom: "1px solid var(--canvas-border)", padding: "48px 28px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: 48 }}>
          {[
            { icon: <Users style={{ width: 16, height: 16, color: "var(--ink-3)" }} />, stat: "50,000+", label: "Active users worldwide" },
            { icon: <Zap style={{ width: 16, height: 16, color: "var(--gold)" }} />,     stat: "< 3 sec",  label: "Average generation time" },
            { icon: <Shield style={{ width: 16, height: 16, color: "var(--ink-3)" }} />, stat: "100%",    label: "Data privacy guaranteed" },
          ].map(({ icon, stat, label }) => (
            <div key={label} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {icon}
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em", lineHeight: 1 }}>{stat}</div>
              <p style={{ color: "var(--ink-4)", fontSize: "0.82rem" }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "88px 28px 120px" }}>
        <div style={{
          background: "var(--ink)", borderRadius: 24,
          padding: "64px 56px", position: "relative", overflow: "hidden",
        }}>
          {/* Subtle grain on dark */}
          <div style={{
            position: "absolute", inset: 0, borderRadius: 24, opacity: 0.04,
            backgroundImage: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", maxWidth: 560 }}>
            <span className="pill" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.7)", marginBottom: 24 }}>
              <Sparkles style={{ width: 10, height: 10 }} />
              Free to Start
            </span>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700, color: "#FFFFFF",
              lineHeight: 1.06, letterSpacing: "-0.025em", marginBottom: 16,
            }}>
              Ready to write smarter,<br />not harder?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: 36 }}>
              Join thousands of creators and professionals who use DraftMind to produce content faster — without sacrificing quality.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <Link to="/register">
                <button className="btn-gold" style={{ padding: "12px 28px", borderRadius: 10, fontSize: "0.9rem" }}>
                  Start for Free <ArrowRight style={{ width: 14, height: 14, display: "inline", marginLeft: 6, verticalAlign: "middle" }} />
                </button>
              </Link>
              <Link to="/about">
                <button style={{
                  padding: "12px 22px", borderRadius: 10, fontSize: "0.9rem",
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)",
                  color: "rgba(255,255,255,0.8)", cursor: "pointer", fontFamily: "'Geist',sans-serif", fontWeight: 500,
                  transition: "all 0.2s",
                }}>
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--canvas-border)", padding: "28px 28px", background: "var(--canvas-2)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: "1rem", color: "var(--ink)" }}>DraftMind</span>
          <p style={{ color: "var(--ink-4)", fontSize: "0.8rem" }}>© 2026 DraftMind. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;

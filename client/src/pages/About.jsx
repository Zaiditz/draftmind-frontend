import Navbar from "@/components/layout/Navbar";

import { Sparkles, Heart, Zap, Globe, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f2eb",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* NOISE */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          opacity: 0.045,
          backgroundImage: "radial-gradient(#000 0.7px, transparent 0.7px)",
          backgroundSize: "14px 14px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Navbar />

      <main
        style={{
          position: "relative", 
          zIndex: 2,
        }}
      >
        {/* HERO */}
        <section
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "90px 42px 110px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: 80,
              alignItems: "center",
            }}
          >
            {/* LEFT */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  borderRadius: 999,
                  background: "rgba(201,115,26,0.08)",
                  border: "1px solid rgba(201,115,26,0.18)",
                  marginBottom: 28,
                }}
              ></div>

              <h1
                style={{
                  fontSize: "clamp(4rem, 8vw, 7rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.08em",
                  color: "#111",
                  fontWeight: 700,
                  marginBottom: 34,
                }}
              >
                Built for
                <br />
                creators who
                <br />
                value{" "}
                <span
                  style={{
                    color: "#C9731A",
                    fontStyle: "italic",
                  }}
                >
                  clarity
                </span>{" "}
                and craft.
              </h1>

              <p
                style={{
                  maxWidth: 640,
                  fontSize: "1.18rem",
                  lineHeight: 1.9,
                  color: "rgba(0,0,0,0.58)",
                  marginBottom: 42,
                }}
              >
                DraftMind helps writers, creators, founders, and teams generate
                polished content without sacrificing tone, clarity, or
                originality.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: 14,
                  flexWrap: "wrap",
                }}
              >
                <button
                  style={{
                    height: 60,
                    padding: "0 28px",
                    borderRadius: 18,
                    border: "none",
                    background:
                      "linear-gradient(180deg, #1A1411 0%, #0E0A08 100%)",
                    color: "white",
                    fontWeight: 600,
                    fontSize: "1rem",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    boxShadow: "0 14px 30px rgba(0,0,0,0.12)",
                    cursor: "pointer",
                  }}
                >
                  Start Creating
                  <ArrowRight
                    style={{
                      width: 18,
                      height: 18,
                    }}
                  />
                </button>

                <button
                  style={{
                    height: 60,
                    padding: "0 28px",
                    borderRadius: 18,
                    border: "1px solid rgba(0,0,0,0.08)",
                    background: "rgba(255,255,255,0.6)",
                    backdropFilter: "blur(12px)",
                    fontSize: "1rem",
                    color: "#111",
                    cursor: "pointer",
                  }}
                >
                  Explore Features
                </button>
              </div>
            </div>

            {/* RIGHT */}
            <div
              style={{
                position: "relative",
              }}
            >
              {/* BACK CARD */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "translate(26px, 26px)",
                  borderRadius: 34,
                  background: "rgba(0,0,0,0.06)",
                }}
              />

              {/* MAIN CARD */}
              <div
                style={{
                  position: "relative",
                  background: "rgba(255,255,255,0.78)",
                  backdropFilter: "blur(18px)",
                  border: "1px solid rgba(0,0,0,0.06)",
                  borderRadius: 34,
                  padding: 34,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gap: 18,
                  }}
                >
                  {[
                    {
                      icon: (
                        <Heart
                          style={{
                            width: 16,
                            height: 16,
                            color: "#C9731A",
                          }}
                        />
                      ),
                      title: "Purpose-Built",
                      desc: "Designed around real creative workflows.",
                    },
                    {
                      icon: (
                        <Zap
                          style={{
                            width: 16,
                            height: 16,
                            color: "#111",
                          }}
                        />
                      ),
                      title: "Fast & Fluid",
                      desc: "From idea to publish-ready copy in seconds.",
                    },
                    {
                      icon: (
                        <Globe
                          style={{
                            width: 16,
                            height: 16,
                            color: "#111",
                          }}
                        />
                      ),
                      title: "Universal Quality",
                      desc: "Professional output across every format.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      style={{
                        padding: "22px 20px",
                        borderRadius: 22,
                        background: "rgba(255,255,255,0.74)",
                        border: "1px solid rgba(0,0,0,0.05)",
                      }}
                    >
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "rgba(201,115,26,0.08)",
                          marginBottom: 14,
                        }}
                      >
                        {item.icon}
                      </div>

                      <h3
                        style={{
                          fontSize: "1.15rem",
                          fontWeight: 700,
                          color: "#111",
                          marginBottom: 8,
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        style={{
                          fontSize: "0.95rem",
                          lineHeight: 1.7,
                          color: "rgba(0,0,0,0.55)",
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*  QUOTE SECTION */}
        <section
          style={{
            background: "linear-gradient(180deg, #171311 0%, #0D0907 100%)",
            color: "white",
            borderTopLeftRadius: 42,
            borderTopRightRadius: 42,
            padding: "110px 42px",
          }}
        >
          <div
            style={{
              maxWidth: 980,
              margin: "0 auto",
            }}
          >
            <p
              style={{
                fontSize: "clamp(2rem,4vw,3.4rem)",
                lineHeight: 1.35,
                letterSpacing: "-0.05em",
                fontWeight: 500,
                marginBottom: 34,
              }}
            >
              “I believe great writing shouldn’t be gatekept by time, budget, or
              circumstance.”
            </p>

            <div
              style={{
                width: 120,
                height: 1,
                background: "rgba(255,255,255,0.12)",
                marginBottom: 22,
              }}
            />

            <p
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: "1rem",
              }}
            >
              — Zaid Ali, Founder of DraftMind
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

import { Link } from "react-router-dom";
import { FileText, WandSparkles, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Hero() {
  const [prompt, setPrompt] = useState("");
  const [activeType, setActiveType] = useState("Blog Post");
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  return (
    <>
      <section
        style={{
          maxWidth: 1380,
          margin: "0 auto",
          padding: "100px 28px 72px",
          overflow: "visible",
        }}
        className="page-enter"
      >
        <div
          style={{
            marginTop: 30,
            height: 1,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(245,240,232,0.98) 100%)",

            border: "1px solid rgba(0,0,0,0.06)",

            borderRadius: "34px 34px 42px 34px",

            backdropFilter: "blur(18px)",

            boxShadow: "0 40px 120px rgba(0,0,0,0.08)",
          }}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          {/* LEFT */}

          <div>
            <h1
              style={{
                fontSize: "clamp(4.5rem, 7vw, 7rem)",
                fontWeight: 700,
                fontFamily: "'Inter', sans-serif ", 
                color: "#151210",
                lineHeight: 0.90,
                letterSpacing: "-0.05em",
                marginBottom: 28,
              }}
            >
              Create Exceptional
              <br />
              Content in
              <br />
              <span
                style={{
                  color: "#C96A16",
                  fontStyle: "italic",
                  fontWeight: 900,
                  letterSpacing: "-0.07em",
                }}
              >
                Seconds.
              </span>
            </h1>

            <p
              style={{
                color: "var(--ink-3)",
                fontSize: "1.05rem",
                lineHeight: 1.7,
                maxWidth: 420,
                marginBottom: 36,
              }}
            >
              DraftMind can effortlessly generate blogs, social captions, and
              professional emails — tailored to your needs, instantly.
            </p>

            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Link to="/generate">
                <button
                  className="btn-primary"
                  style={{
                    letterSpacing: "-0.02em",
                    fontWeight: 600,
                    padding: "11px 26px",
                    borderRadius: 18,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: "0.9rem",
                    background:
                      "linear-gradient(180deg, #161210 0%, #0F0B09 100%)",
                  }}
                >
                  Start Generating{" "}
                  <ArrowRight style={{ width: 15, height: 15 }} />
                </button>
              </Link>
              <button
                className="btn-outline"
                style={{
                  padding: "11px 22px",
                  borderRadius: 18,
                  fontSize: "0.9rem",
                }}
              >
                View Demo
              </button>
            </div>

            <div
              style={{
                marginTop: 42,
                color: "var(--ink-4)",
                fontSize: "0.82rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                borderTop: "1px solid var(--canvas-border)",
                paddingTop: 20,
              }}
            >
              Built for creators, startups, marketers and modern teams.
            </div>
          </div>

          {/* RIGHT — Preview card */}
          <div style={{ position: "relative" }}>
            {/* Background accent shape */}
            <div
              style={{
                position: "absolute",
                width: "92%",
                height: "92%",
                right: -24,
                top: 28,
                borderRadius: 36,
                background: "linear-gradient(180deg, #EAE2D6 0%, #DDD2C3 100%)",
                opacity: 0.65,
                zIndex: 0,
                transform: "rotate(-3deg)",
              }}
            />

            <div
              className="card-light"
              style={{
                position: "relative",
                zIndex: 1,
                padding: 32,
                borderRadius: 30,
                boxShadow: "0 40px 100px rgba(0,0,0,0.08)",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(248,244,238,0.98) 100%)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.6)",
                boxShadow:
                  "0 30px 80px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.7)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: 24,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "1.1rem",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      marginBottom: 10,
                      fontWeight: 800,
                    }}
                  >
                    CONTENT WORKSPACE
                  </div>
                  <p
                    style={{
                      color: "var(--ink-4)",
                      fontSize: "0.8rem",
                      marginTop: 2,
                    }}
                  >
                    Generate polished content in seconds
                  </p>
                </div>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: "var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <WandSparkles
                    style={{ width: 16, height: 16, color: "var(--canvas)" }}
                  />
                </div>
              </div>

              {/* Prompt preview */}

              <div
                style={{
                  background:
                    "linear-gradient(180deg, rgba(247,243,238,0.9) 0%, rgba(241,235,228,0.95) 100%)",
                  border: "1px solid rgba(20,20,20,0.08)",
                  borderRadius: 20,
                  padding: 18,
                  marginBottom: 18,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                      "radial-gradient(rgba(0,0,0,0.025) 1px, transparent 1px)",
                    backgroundSize: "12px 12px",
                    pointerEvents: "none",
                  }}
                />

                <p
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--ink-4)",
                    marginBottom: 14,
                    position: "relative",
                    zIndex: 2,
                  }}
                >
                  Prompt
                </p>

                <textarea
                  placeholder="Write a high-converting blog about AI tools for modern content teams..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  style={{
                    width: "100%",
                    minHeight: 130,
                    resize: "none",
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    color: "var(--ink)",
                    fontFamily: "inherit",
                    position: "relative",
                    zIndex: 2,
                  }}
                />

                <div
                  style={{
                    position: "relative",
                    zIndex: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 16,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                    }}
                  >
                    {["Blog Post", "Email Draft", "Social Caption"].map(
                      (item) => (
                        <button
                          key={item}
                          onClick={() => setActiveType(item)}
                          style={{
                            border: "1px solid rgba(20,20,20,0.08)",
                            background:
                              activeType === item
                                ? "linear-gradient(180deg,#1A1410 0%, #0E0A08 100%)"
                                : "rgba(255,255,255,0.7)",
                            color:
                              activeType === item
                                ? "#fff"
                                : "rgba(20,20,20,0.7)",
                            borderRadius: 999,
                            padding: "10px 14px",
                            fontSize: ".76rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "all .25s ease",
                          }}
                        >
                          {item}
                        </button>
                      ),
                    )}
                  </div>

                  <div
                    style={{
                      color: "var(--ink-4)",
                      fontSize: ".76rem",
                      fontWeight: 600,
                    }}
                  >
                    {prompt.length}/500
                  </div>
                </div>
              </div>

              {/* Output preview */}
              <div
                style={{
                  marginTop: 20,
                  padding: 26,

                  borderRadius: 28,

                  background: "rgba(255,255,255,0.78)",

                  border: "1px solid rgba(201, 138, 45, 0.22)",

                  boxShadow: "0 10px 30px rgba(0,0,0,0.04)",

                  backdropFilter: "blur(10px)",
                }}
              >
                {/* TOP */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",

                    gap: 20,

                    marginBottom: 20,

                    flexWrap: "wrap",
                  }}
                >
                  {/* LEFT */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,

                        borderRadius: 14,

                        background: "rgba(201,138,45,0.10)",

                        border: "1px solid rgba(201,138,45,0.18)",

                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FileText
                        style={{
                          width: 18,
                          height: 18,
                          color: "var(--gold)",
                        }}
                      />
                    </div>

                    <div>
                      <h4
                        style={{
                          margin: 0,

                          fontSize: "1.08rem",

                          fontWeight: 700,

                          color: "var(--ink)",

                          letterSpacing: "-0.02em",
                        }}
                      >
                        Ready to Generate
                      </h4>

                      <p
                        style={{
                          marginTop: 4,

                          color: "var(--ink-4)",

                          fontSize: "0.88rem",
                        }}
                      >
                        Your content will appear instantly
                      </p>
                    </div>
                  </div>

                  {/* BUTTON */}
                  <button
                    onClick={() => {
                      console.log("clicked");

                      if (isAuthenticated) {
                        navigate("/generate", {
                          state: {
                            prompt: prompt,
                            type: "Blog Post",
                          },
                        });
                      } else {
                        setShowLoginPopup(true);
                      }
                    }}
                    style={{
                      height: 54,
                      padding: "0 30px",
                      borderRadius: 18,
                      border: "none",
                      cursor: "pointer",
                      background:
                        "linear-gradient(180deg, #1A1411 0%, #0E0A08 100%)",
                      color: "white",
                      fontWeight: 600,
                      fontSize: "1rem",
                      boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
                    }}
                  >
                    Generate →
                  </button>
                </div>

                {/* CONTENT */}
                <div
                  style={{
                    color: "rgba(20,20,20,0.70)",

                    lineHeight: 1.8,

                    fontSize: ".97rem",
                  }}
                >
                  {prompt.length > 0 ? (
                    <>
                      DraftMind is preparing a{" "}
                      <span
                        style={{
                          fontWeight: 700,
                          color: "var(--ink)",
                        }}
                      >
                        {activeType}
                      </span>{" "}
                      based on your prompt. Your generated content will appear
                      here instantly with polished formatting and clean
                      structure.
                    </>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 10,

                        paddingTop: 6,
                      }}
                    >
                      {[100, 92, 84, 66].map((w, i) => (
                        <div
                          key={i}
                          style={{
                            height: 8,

                            borderRadius: 999,

                            width: `${w}%`,

                            background:
                              "linear-gradient(90deg, rgba(0,0,0,0.05), rgba(0,0,0,0.025))",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`@media (max-width: 820px) { section > div { grid-template-columns: 1fr !important; gap: 48px !important; } }`}</style>
      </section>

      {showLoginPopup && (
        <div
          onClick={() => setShowLoginPopup(false)}
          style={{
            position: "fixed",
            inset: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.42)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999999,
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 460,
              background: "rgba(255,255,255,0.92)",
              borderRadius: 30,
              padding: 38,
              boxShadow: "0 40px 100px rgba(0,0,0,0.22)",
              border: "1px solid rgba(255,255,255,0.45)",
            }}
          >
            <h2
              style={{
                fontSize: "2.3rem",
                lineHeight: 1.1,
                marginBottom: 14,
                color: "var(--ink)",
                letterSpacing: "-0.04em",
              }}
            >
              Continue with DraftMind
            </h2>

            <p
              style={{
                color: "var(--ink-3)",
                lineHeight: 1.7,
                marginBottom: 28,
              }}
            >
              Go ahead & Create an account to generate content and save your work.
            </p>

            <div style={{ display: "flex", gap: 12 }}>
              <Link to="/register" style={{ flex: 1 }}>
                <button
                  style={{
                    width: "100%",
                    height: 54,
                    borderRadius: 16,
                    border: "none",
                    background:
                      "linear-gradient(180deg,#1A1410 0%, #0E0A08 100%)",
                    color: "#fff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Create Account
                </button>
              </Link>

              <Link to="/login" style={{ flex: 1 }}>
                <button
                  style={{
                    width: "100%",
                    height: 54,
                    borderRadius: 16,
                    border: "1px solid rgba(20,20,20,0.08)",
                    background: "#fff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Log In
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default Hero;

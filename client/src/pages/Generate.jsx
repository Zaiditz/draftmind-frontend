import Sidebar from "../components/layout/Sidebar";
import {
  Sparkles,
  Copy,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { generateAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import ReactMarkdown from "react-markdown";
import { Link, useNavigate } from "react-router-dom";

export default function Generate() {
  const { user, updateUser } = useAuth();
  const location = useLocation();
  const [prompt, setPrompt] = useState(location.state?.prompt || "");
  const [type, setType] = useState(location.state?.type || "Blog Post");
  const [tone, setTone] = useState("Professional");

  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const handleGenerate = async () => {
    if (!prompt.trim() || prompt.trim().length < 10) {
      setError("Please enter a prompt of at least 10 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setOutput("");

    try {
      const { data } = await generateAPI.create({
        prompt: prompt.trim(),
        type,
        tone,
      });

      setOutput(data.generation.output);
      setWordCount(data.generation.wordCount);

      updateUser({
        generationsUsed: (user?.generationsUsed || 0) + 1,
      });
    } catch (err) {
      const msg =
        err.response?.data?.message || "Generation failed. Please try again.";

      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);

    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  const FREE_LIMIT = 10;
  const usageLeft = FREE_LIMIT - (user?.generationsUsed || 0);

  return (
    <div
      style={{
        display: "flex",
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

      <Sidebar />

      <main
        style={{
          flex: 1,

          padding: "30px 46px 60px",

          overflowY: "auto",

          position: "relative",

          zIndex: 2,
        }}
      >
        {/* HERO */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 15,
            gap: 5,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "clamp(3rem,5vw,4.8rem)",

                lineHeight: 0.9,

                letterSpacing: "-0.08em",

                color: "#111",

                fontWeight: 700,

                marginBottom: 20,
              }}
            >
              Create polished
              <br />
              content with{" "}
              <span
                style={{
                  color: "#C9731A",
                  fontStyle: "italic",
                }}
              >
                clarity.
              </span>
            </h1>

 
          </div>

          {user?.plan === "free" && (
            <div
              style={{
                minWidth: 180,

                paddingTop: 18,
              }}
            >
              <p
                style={{
                  fontSize: "0.72rem",

                  color: "rgba(0,0,0,0.4)",

                  marginBottom: 8,

                  fontWeight: 700,

                  letterSpacing: "0.14em",

                  textTransform: "uppercase",
                }}
              >
                Free Plan
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    flex: 1,

                    height: 6,

                    borderRadius: 999,

                    background: "rgba(0,0,0,0.08)",

                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",

                      borderRadius: 999,

                      transition: "width .4s ease",

                      background: usageLeft <= 2 ? "#EF4444" : "#111",

                      width: `${Math.max(
                        0,
                        (user.generationsUsed / FREE_LIMIT) * 100,
                      )}%`,
                    }}
                  />
                </div>

                <span
                  style={{
                    fontSize: "0.78rem",

                    color: usageLeft <= 2 ? "#EF4444" : "rgba(0,0,0,0.45)",
                  }}
                >
                  {usageLeft} left
                </span>
              </div>
            </div>
          )}
        </div>

        {/* GRID */}
        <div
          style={{
            display: "grid",

            gridTemplateColumns: "1.05fr 0.95fr",

            gap: 28,

            alignItems: "start",
          }}
        >
          {/* LEFT */}
          <div
            style={{
              background: "rgba(255,255,255,0.72)",

              backdropFilter: "blur(16px)",

              border: "1px solid rgba(0,0,0,0.05)",

              borderRadius: 32,

              boxShadow: "0 20px 60px rgba(0,0,0,0.06)",

              padding: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,

                marginBottom: 28,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,

                  borderRadius: 14,

                  background: "rgba(201,115,26,0.08)",

                  border: "1px solid rgba(201,115,26,0.16)",

                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Sparkles
                  style={{
                    width: 17,
                    height: 17,
                    color: "#C9731A",
                  }}
                />
              </div>

              <div>
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "#111",
                    marginBottom: 4,
                  }}
                >
                  Content Generator
                </h3>

                <p
                  style={{
                    color: "rgba(0,0,0,0.45)",

                    fontSize: "0.9rem",
                  }}
                >
                  Describe what you need
                </p>
              </div>
            </div>

            <label className="field-label">Prompt</label>

            <textarea
              className="form-input"
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
                setError("");
              }}
              placeholder="Describe the content you want to generate..."
              style={{
                width: "100%",

                minHeight: 220,

                resize: "none",

                padding: "18px 18px",

                lineHeight: 1.8,

                borderRadius: 24,

                marginBottom: 22,

                background: "rgba(245,242,235,0.72)",

                border: "1px solid rgba(0,0,0,0.06)",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,

                marginBottom: 18,
              }}
            >
              <div>
                <label className="field-label">Format</label>

                <select
                  className="form-select"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  style={{
                    width: "100%",
                    height: 52,
                    borderRadius: 16,
                    padding: "0 14px",
                  }}
                >
                  <option>Blog Post</option>
                  <option>Email Draft</option>
                  <option>Social Caption</option>
                </select>
              </div>

              <div>
                <label className="field-label">Tone</label>

                <select
                  className="form-select"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  style={{
                    width: "100%",
                    height: 52,
                    borderRadius: 16,
                    padding: "0 14px",
                  }}
                >
                  <option>Professional</option>
                  <option>Conversational</option>
                  <option>Creative</option>
                  <option>Formal</option>
                </select>
              </div>
            </div>

            {error && (
              <div
                style={{
                  display: "flex",
                  gap: 8,

                  padding: "12px 14px",

                  borderRadius: 14,

                  background: "#FEF2F2",

                  border: "1px solid #FECACA",

                  marginBottom: 16,
                }}
              >
                <AlertCircle
                  style={{
                    width: 14,
                    height: 14,
                    color: "#DC2626",
                    marginTop: 2,
                  }}
                />

                <p
                  style={{
                    color: "#DC2626",

                    fontSize: "0.85rem",

                    lineHeight: 1.6,
                  }}
                >
                  {error}
                </p>
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              style={{
                width: "100%",

                height: 58,

                borderRadius: 18,

                border: "none",

                background: "linear-gradient(180deg, #1A1411 0%, #0E0A08 100%)",

                color: "white",

                fontWeight: 600,

                fontSize: "1rem",

                boxShadow: "0 14px 30px rgba(0,0,0,0.14)",

                cursor: "pointer",

                transition: "all .3s ease",

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                gap: 10,
              }}
            >
              {loading ? (
                <>
                  <span
                    style={{
                      animation: "spin 1s linear infinite",
                    }}
                  >
                    ◌
                  </span>
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles
                    style={{
                      width: 16,
                      height: 16,
                    }}
                  />
                  Generate Content
                </>
              )}
            </button>
          </div>

          {/* RIGHT */}
          <div
            style={{
              background: "rgba(255,255,255,0.72)",

              backdropFilter: "blur(16px)",

              border: "1px solid rgba(0,0,0,0.05)",

              borderRadius: 32,

              boxShadow: "0 20px 60px rgba(0,0,0,0.06)",

              padding: 32,

              minHeight: 700,
            }}
          >
            {output ? (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",

                    alignItems: "center",

                    marginBottom: 24,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: "1.08rem",
                        fontWeight: 700,
                        color: "#111",
                        marginBottom: 5,
                      }}
                    >
                      Generated Content
                    </h3>

                    <p
                      style={{
                        color: "rgba(0,0,0,0.45)",

                        fontSize: "0.9rem",
                      }}
                    >
                      {wordCount} words · {type}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                    }}
                  >
                    <button
                      onClick={handleCopy}
                      style={{
                        padding: "10px 16px",

                        borderRadius: 14,

                        border: "1px solid rgba(0,0,0,0.06)",

                        background: "rgba(245,242,235,0.72)",

                        cursor: "pointer",

                        display: "flex",

                        alignItems: "center",

                        gap: 6,
                      }}
                    >
                      {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}

                      {copied ? "Copied" : "Copy"}
                    </button>

                    <button
                      onClick={() => {
                        setOutput("");
                        setWordCount(0);
                      }}
                      style={{
                        width: 44,
                        borderRadius: 14,

                        border: "1px solid rgba(0,0,0,0.06)",

                        background: "rgba(245,242,235,0.72)",

                        cursor: "pointer",
                      }}
                    >
                      <RotateCcw size={14} />
                    </button>
                  </div>
                </div>

                <div
                  className="prose-output"
                  style={{
                    lineHeight: 1.9,

                    color: "rgba(0,0,0,0.76)",
                  }}
                >
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </>
            ) : (
              <div
                style={{
                  padding: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,

                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,

                      borderRadius: 14,

                      background: "rgba(201,115,26,0.08)",

                      border: "1px solid rgba(201,115,26,0.16)",

                      display: "flex",

                      alignItems: "center",

                      justifyContent: "center",

                      color: "#C9731A",

                      fontWeight: 700,
                    }}
                  >
                    ✦
                  </div>

                  <div>
                    <h3
                      style={{
                        fontSize: "1.05rem",

                        fontWeight: 700,

                        color: "#111",

                        marginBottom: 4,
                      }}
                    >
                      Live Preview
                    </h3>

                    <p
                      style={{
                        fontSize: "0.9rem",

                        color: "rgba(0,0,0,0.45)",
                      }}
                    >
                      Your generated content will appear here.
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    padding: 24,

                    borderRadius: 24,

                    background: "rgba(245,242,235,0.72)",

                    border: "1px solid rgba(0,0,0,0.05)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "1.02rem",

                      lineHeight: 1.9,

                      color: "rgba(0,0,0,0.72)",

                      marginBottom: 22,
                    }}
                  >
                    The future of content creation is no longer about producing
                    more — it’s about producing sharper, more intentional
                    writing aligned with your audience and voice.
                  </p>

                  <div
                    style={{
                      display: "grid",
                      gap: 10,
                    }}
                  >
                    {[72, 95, 84, 58].map((w, i) => (
                      <div
                        key={i}
                        style={{
                          height: 8,

                          width: `${w}%`,

                          borderRadius: 999,

                          background:
                            "linear-gradient(90deg, rgba(0,0,0,0.08), rgba(0,0,0,0.03))",

                          animation: "pulse 2s ease-in-out infinite",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <style>{`
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes pulse {
            0% {
              opacity: .4;
            }

            50% {
              opacity: 1;
            }

            100% {
              opacity: .4;
            }
          }

          .prose-output h1,
          .prose-output h2,
          .prose-output h3 {
            color: #111;
            margin: 1.2rem 0 .7rem;
            letter-spacing: -0.03em;
            line-height: 1.1;
          }

          .prose-output h1 {
            font-size: 2rem;
          }

          .prose-output h2 {
            font-size: 1.5rem;
          }

          .prose-output h3 {
            font-size: 1.15rem;
          }

          .prose-output p {
            margin-bottom: 1rem;
          }

          .prose-output ul,
          .prose-output ol {
            padding-left: 1.3rem;
            margin-bottom: 1rem;
          }

          .prose-output li {
            margin-bottom: .4rem;
          }

          @media (max-width: 980px) {
            main {
              padding: 28px !important;
            }

            main > div:nth-child(2) {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </main>
    </div>
  );
}

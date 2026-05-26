import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const emailRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/generate";

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    setForm((p) => ({
      ...p,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Both fields are required.");
      return;
    }

    setLoading(true);

    try {
      await login(form.email, form.password);

      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f2eb",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      {/* NOISE */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          backgroundImage: "radial-gradient(#000 0.7px, transparent 0.7px)",
          backgroundSize: "14px 14px",
          pointerEvents: "none",
        }}
      />

      {/* GLOW */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(201,115,26,0.18), transparent 70%)",
          top: -140,
          right: -120,
          filter: "blur(90px)",
        }}
      />

      {/* CARD */}
      <div
        style={{
          width: "100%",
          maxWidth: 560,

          background: "rgba(255,255,255,0.78)",

          backdropFilter: "blur(18px)",

          border: "1px solid rgba(0,0,0,0.06)",

          borderRadius: 36,

          padding: "52px",

          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",

          position: "relative",

          zIndex: 2,

          animation: "floatAuth 6s ease-in-out infinite",
        }}
      >
        {/* LOGO */}
        <Link
          to="/"
          style={{
            textDecoration: "none",
            display: "inline-block",
            marginBottom: 36,
          }}
        >
        </Link>

        {/* TITLE */}
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: 700,
            color: "#111",
            letterSpacing: "-0.05em",
            marginBottom: 10,
            lineHeight: 1,
            textAlign: "center",
          }}
        >
          Welcome back
        </h1>

        <p
          style={{
            color: "rgba(0,0,0,0.55)",
            fontSize: "1rem",
            marginBottom: 34,
            textAlign: "center",
          }}
        >
          Sign in to your account
        </p>

        {/* ERROR */}
        {error && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 18px",
              borderRadius: 18,
              background: "#FEF2F2",
              border: "1px solid #FECACA",
              marginBottom: 22,
            }}
          >
            <AlertCircle
              style={{
                width: 16,
                height: 16,
                color: "#DC2626",
                flexShrink: 0,
              }}
            />

            <p
              style={{
                fontSize: "0.9rem",
                color: "#DC2626",
              }}
            >
              {error}
            </p>
          </div>
        )}

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {/* EMAIL */}
          <div>
            <label
              style={{
                display: "block",
                marginBottom: 10,
                fontSize: "0.82rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(0,0,0,0.7)",
              }}
            >
              Email Address
            </label>

            <input
              ref={emailRef}
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              style={{
                width: "100%",
                height: 58,

                borderRadius: 18,

                border: "1px solid rgba(0,0,0,0.08)",

                background: "rgba(255,255,255,0.7)",

                padding: "0 18px",

                fontSize: "1rem",

                outline: "none",
              }}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label
              style={{
                display: "block",
                marginBottom: 10,
                fontSize: "0.82rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(0,0,0,0.7)",
              }}
            >
              Password
            </label>

            <div style={{ position: "relative" }}>
              <input
                name="password"
                type={show ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                style={{
                  width: "100%",
                  height: 58,
                  borderRadius: 18,
                  border: "1px solid rgba(0,0,0,0.08)",
                  background: "rgba(255,255,255,0.7)",
                  padding: "0 50px 0 18px",
                  fontSize: "1rem",
                  outline: "none",
                }}
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                style={{
                  position: "absolute",
                  right: 16,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "rgba(0,0,0,0.45)",
                }}
              >
                {show ? (
                  <EyeOff
                    style={{
                      width: 18,
                      height: 18,
                    }}
                  />
                ) : (
                  <Eye
                    style={{
                      width: 18,
                      height: 18,
                    }}
                  />
                )}
              </button>
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              height: 60,
              borderRadius: 20,
              border: "none",
              background: "linear-gradient(180deg, #1A1411 0%, #0E0A08 100%)",
              color: "white",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: "pointer",
              marginTop: 10,
              boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* FOOTER */}
        <p
          style={{
            color: "rgba(0,0,0,0.55)",
            fontSize: "0.92rem",
            textAlign: "center",
            marginTop: 26,
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "#111",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Create one
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes floatAuth {
          0% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-8px);
          }

          100% {
            transform: translateY(0px);
          }
        }
      `}</style>
    </div>
  );
}

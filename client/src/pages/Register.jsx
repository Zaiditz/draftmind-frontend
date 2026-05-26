import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nameRef = useRef(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    nameRef.current?.focus();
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

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      await register(form.name, form.email, form.password);

      navigate("/generate");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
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

          width: 520,
          height: 520,

          background:
            "radial-gradient(circle, rgba(201,115,26,0.18), transparent 70%)",

          bottom: -180,
          left: -120,

          filter: "blur(90px)",
        }}
      />

      {/* CARD */}
      <div
        style={{
          width: "100%",
          maxWidth: 580,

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
          }}
        >
          Create an account
        </h1>

        <p
          style={{
            color: "rgba(0,0,0,0.55)",

            fontSize: "1rem",

            marginBottom: 28,
          }}
        >
          Start generating content for free
        </p>

        {/* FREE PLAN */}
        <div
          style={{
            display: "flex",

            alignItems: "flex-start",

            gap: 12,

            padding: "16px 18px",

            borderRadius: 20,

            background: "rgba(34,197,94,0.08)",

            border: "1px solid rgba(34,197,94,0.18)",

            marginBottom: 26,
          }}
        >
          <CheckCircle2
            style={{
              width: 18,
              height: 18,
              color: "#16A34A",
              flexShrink: 0,
              marginTop: 1,
            }}
          />

          <p
            style={{
              color: "#166534",

              fontSize: "0.94rem",

              lineHeight: 1.5,
            }}
          >
            Free plan includes 10 AI generations. No credit card required.
          </p>
        </div>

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
          {/* NAME */}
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
              Full Name
            </label>

            <input
              ref={nameRef}
              name="name"
              type="text"
              value={form.name}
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

            <div
              style={{
                position: "relative",
              }}
            >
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
            {loading ? "Creating account..." : "Create Account"}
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
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#111",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Sign in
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

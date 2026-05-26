import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: scrolled ? 18 : 34,
        zIndex: 999,
        transition: "all 0.45s cubic-bezier(0.19, 1, 0.22, 1)",
        padding: scrolled ? "0 24px" : "0 42px",
      }}
    >
      <nav
        style={{
          maxWidth: scrolled ? 1180 : 1380,
          margin: "0 auto",
          height: scrolled ? 70 : 120,

          borderRadius: scrolled ? 24 : 42,

          padding: scrolled ? "0 24px" : "0 36px",

          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",

          transition: "all 0.45s cubic-bezier(0.19, 1, 0.22, 1)",

          background: scrolled
            ? "rgba(255,255,255,0.72)"
            : "rgba(255,255,255,0.45)",

          backdropFilter: "blur(18px)",

          border: "1px solid rgba(0,0,0,0.06)",

          boxShadow: scrolled
            ? "0 10px 40px rgba(0,0,0,0.08)"
            : "0 20px 60px rgba(0,0,0,0.04)",
        }}
      >
        {/* LOGO */}
        <Link
          to="/"
          style={{
            fontFamily: "'Cormorant Garamond', serif",

            fontSize: scrolled ? "2.4rem" : "4.4rem",

            fontWeight: 700,
            fontStyle: "italic",

            letterSpacing: "-0.07em",

            color: "var(--ink)",

            textDecoration: "none",

            transform: "skewX(-8deg)",

            transition: "all 0.45s cubic-bezier(0.19, 1, 0.22, 1)",
          }}
        >
          DraftMind
        </Link>

        {/* LINKS */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: scrolled ? 28 : 40,

            transition: "all 0.4s ease",
          }}
        >
          {["Generate", "History", "About"].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              style={{
                color: "var(--ink-3)",
                textDecoration: "none",

                fontSize: scrolled ? "0.92rem" : "1rem",

                transition: "all 0.3s ease",

                fontWeight: 500,
              }}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* BUTTONS */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Link to="/login">
            <button
              style={{
                height: scrolled ? 42 : 48,
                padding: scrolled ? "0 18px" : "0 52px",

                borderRadius: 18,

                border: "1px solid rgba(0,0,0,0.08)",

                background: "transparent",

                fontSize: scrolled ? "0.88rem" : "0.95rem",

                transition: "all 0.45s cubic-bezier(0.19, 1, 0.22, 1)",

                cursor: "pointer",
              }}
            >
              Log in
            </button>
          </Link>

          <Link to="/register">
            <button
              style={{
                height: scrolled ? 42 : 60,
                padding: scrolled ? "0 22px" : "0 28px",

                borderRadius: 18,

                border: "none",

                background: "linear-gradient(180deg, #1A1411 0%, #0E0A08 100%)",

                color: "white",

                fontWeight: 600,

                fontSize: scrolled ? "0.9rem" : "0.98rem",

                boxShadow: "0 12px 30px rgba(0,0,0,0.15)",

                transition: "all 0.45s cubic-bezier(0.19, 1, 0.22, 1)",

                cursor: "pointer",
              }}
            >
              Get Started
            </button>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

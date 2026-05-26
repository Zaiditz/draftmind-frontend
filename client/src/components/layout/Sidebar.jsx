import { Link, useLocation, useNavigate } from "react-router-dom";
import { Sparkles, History, PenSquare, Settings, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  {
    to: "/generate",
    icon: Sparkles,
    label: "Generate",
  },
  {
    to: "/history",
    icon: History,
    label: "History",
  },
  {
    to: "/",
    icon: PenSquare,
    label: "Templates",
  },
];

function Sidebar() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const FREE_LIMIT = 10;
  const used = user?.generationsUsed || 0;

  return (
    <aside
      style={{
        width: 290,
        flexShrink: 0,
        minHeight: "100vh",
        display: "flex",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "28px 18px",
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(20px)",
        borderRight: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      {/* TOP */}
      <div>
        {/* LOGO */}
        <Link
          to="/"
          style={{
            display: "block",
            textDecoration: "none",
            marginBottom: 34,
          }}
        >
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              fontStyle: "italic",
              letterSpacing: "-0.09em",
              color: "#111",
              lineHeight: 0.9,
            }}
          >
            DraftMind
          </h1>
        </Link>

        {/* USER CARD */}
        {user && (
          <div
            style={{
              padding: 22,
              borderRadius: 30,
              background: "rgba(255,255,255,0.82)",
              border: "1px solid rgba(0,0,0,0.05)",
              boxShadow: "0 14px 40px rgba(0,0,0,0.04)",
              marginBottom: 28,
            }}
          >
            {/* AVATAR */}
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 20,
                background: "linear-gradient(180deg,#1A1411 0%, #0E0A08 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "1.1rem",
                fontWeight: 700,
                marginBottom: 18,
                boxShadow: "0 14px 24px rgba(0,0,0,0.14)",
              }}
            >
              {user.name?.charAt(0)}
            </div>

            {/* NAME */}
            <h3
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "#111",
                marginBottom: 4,
              }}
            >
              {user.name}
            </h3>

            {/* EMAIL */}
            <p
              style={{
                color: "rgba(0,0,0,0.45)",
                fontSize: "0.86rem",
                marginBottom: 20,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user.email}
            </p>

            {/* PLAN */}
            {user.plan === "free" && (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#C9731A",
                    }}
                  >
                    Free Plan
                  </span>

                  <span
                    style={{
                      fontSize: "0.82rem",
                      color: "rgba(0,0,0,0.45)",
                    }}
                  >
                    {used}/{FREE_LIMIT}
                  </span>
                </div>

                <div
                  style={{
                    height: 6,
                    borderRadius: 999,
                    background: "rgba(0,0,0,0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${(used / FREE_LIMIT) * 100}%`,
                      borderRadius: 999,
                      background: "linear-gradient(90deg,#111,#2A211D)",
                      transition: "width .4s ease",
                    }}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* NAVIGATION */}
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {navItems.map(({ to, icon: Icon, label }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                style={{
                  height: 58,
                  borderRadius: 22,
                  padding: "0 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  textDecoration: "none",
                  color: active ? "#111" : "rgba(0,0,0,0.58)",
                  fontWeight: active ? 600 : 500,
                  background: active ? "rgba(0,0,0,0.06)" : "transparent",

                  border: active
                    ? "1px solid rgba(0,0,0,0.05)"
                    : "1px solid transparent",

                  transition: "all .25s ease",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = "rgba(0,0,0,0.04)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                <Icon
                  style={{
                    width: 18,
                    height: 18,
                  }}
                />

                <span
                  style={{
                    fontSize: "0.96rem",
                  }}
                >
                  {label}
                </span>

                {active && (
                  <div
                    style={{
                      marginLeft: "auto",
                      width: 7,
                      height: 7,
                      borderRadius: 999,
                      background: "#C9731A",
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM */}
      <div>
        {/* SETTINGS */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {[
            {
              icon: Settings,
              label: "Settings",
              action: null,
            },

            {
              icon: LogOut,
              label: "Log out",
              action: handleLogout,
            },
          ].map(({ icon: Icon, label, action }) => (
            <button
              key={label}
              onClick={action || undefined}
              style={{
                height: 54,
                borderRadius: 18,
                border: "1px solid transparent",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "0 16px",
                color: "rgba(0,0,0,0.52)",
                fontSize: "0.92rem",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all .25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,0,0,0.04)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <Icon
                style={{
                  width: 17,
                  height: 17,
                }}
              />

              {label}
            </button>
          ))}
        </div>
        {/* MINI INFO CARD */}
        <div
          style={{
            padding: "20px 18px",
            borderRadius: 24,
            background: "rgba(255,255,255,0.72)",
            border: "1px solid rgba(0,0,0,0.04)",
            backdropFilter: "blur(12px)",
            marginTop: 18,
          }}
        >
          <p
            style={{
              fontSize: "0.68rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "rgba(0,0,0,0.35)",
              marginBottom: 14,
              fontWeight: 700,
            }}
          >
            DraftMind
          </p>

          <h3
            style={{
              fontSize: "1.45rem",
              lineHeight: 1.05,
              letterSpacing: "-0.05em",
              color: "#111",
              marginBottom: 12,
              fontWeight: 700,
            }}
          >
            Write smarter.
          </h3>

          <p
            style={{
              fontSize: "0.88rem",
              lineHeight: 1.7,
              color: "rgba(0,0,0,0.48)",
            }}
          >
            AI-powered writing for blogs, emails, and social content.
          </p>
        </div>
      </div>
    </aside>
  );
}
export default Sidebar;

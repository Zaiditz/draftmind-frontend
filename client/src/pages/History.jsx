import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import {
  FileText,
  Mail,
  MessageSquare,
  Copy,
  Trash2,
  Clock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState, useEffect } from "react";
import { historyAPI } from "../services/api";
import ReactMarkdown from "react-markdown";

const TYPE_ICONS = {
  "Blog Post": FileText,
  "Email Draft": Mail,
  "Social Caption": MessageSquare,
};

function HistoryItem({ item, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const Icon = TYPE_ICONS[item.type] || FileText;

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(item.output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!confirm("Delete this generation?")) return;
    setDeleting(true);
    try {
      await historyAPI.deleteOne(item._id);
      onDelete(item._id);
    } catch {
      setDeleting(false);
    }
  };

  const dateStr = new Date(item.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="card-light" style={{ overflow: "hidden" }}>
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 9,
            background: "var(--canvas-2)",
            border: "1px solid var(--canvas-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icon style={{ width: 14, height: 14, color: "var(--ink-3)" }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 3,
            }}
          >
            <span
              style={{
                fontWeight: 500,
                color: "var(--ink)",
                fontSize: "0.875rem",
              }}
            >
              {item.type}
            </span>
            <span className="pill pill-ink" style={{ fontSize: "0.68rem" }}>
              {item.tone}
            </span>
            <span
              style={{
                fontSize: "0.72rem",
                color: "var(--ink-4)",
                marginLeft: "auto",
              }}
            >
              {item.wordCount} words
            </span>
          </div>
          <p
            style={{
              color: "var(--ink-4)",
              fontSize: "0.8rem",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {item.prompt}
          </p>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
            marginLeft: 12,
          }}
        >
          <span
            style={{
              color: "var(--ink-4)",
              fontSize: "0.75rem",
              whiteSpace: "nowrap",
            }}
          >
            {dateStr}
          </span>
          <button
            onClick={handleCopy}
            style={{
              padding: "4px 8px",
              borderRadius: 6,
              background: copied ? "#F0FDF4" : "var(--canvas-2)",
              border: `1px solid ${copied ? "#BBF7D0" : "var(--canvas-border)"}`,
              color: copied ? "#16A34A" : "var(--ink-4)",
              cursor: "pointer",
            }}
          >
            {copied ? (
              <CheckCircle2 style={{ width: 12, height: 12 }} />
            ) : (
              <Copy style={{ width: 12, height: 12 }} />
            )}
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            style={{
              padding: "4px 8px",
              borderRadius: 6,
              background: "var(--canvas-2)",
              border: "1px solid var(--canvas-border)",
              color: "var(--ink-4)",
              cursor: "pointer",
              opacity: deleting ? 0.5 : 1,
            }}
          >
            <Trash2 style={{ width: 12, height: 12 }} />
          </button>
          {expanded ? (
            <ChevronUp
              style={{ width: 14, height: 14, color: "var(--ink-4)" }}
            />
          ) : (
            <ChevronDown
              style={{ width: 14, height: 14, color: "var(--ink-4)" }}
            />
          )}
        </div>
      </div>
      {expanded && (
        <div
          style={{
            borderTop: "1px solid var(--canvas-border)",
            padding: "18px 20px",
            background: "var(--canvas-2)",
          }}
        >
          <div
            style={{
              fontFamily: "'Geist', sans-serif",
              fontSize: "0.875rem",
              lineHeight: 1.8,
              color: "var(--ink-2)",
            }}
            className="prose-output"
          >
            <ReactMarkdown>{item.output}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    historyAPI
      .getAll({ limit: 50 })
      .then(({ data }) => setItems(data.data))
      .catch(() => setError("Failed to load history."))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (id) =>
    setItems((prev) => prev.filter((i) => i._id !== id));

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "var(--canvas)",
      }}
    >
      <Sidebar />
      <main
        style={{ flex: 1, padding: "36px 36px", overflowY: "auto" }}
        className="page-enter"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 6,
          }}
        >
          <Clock style={{ width: 15, height: 15, color: "var(--ink-4)" }} />
          <span
            style={{
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--ink-4)",
            }}
          >
            History
          </span>
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "2rem",
            fontWeight: 700,
            color: "var(--ink)",
            letterSpacing: "-0.025em",
            marginBottom: 6,
          }}
        >
          Previous Generations
        </h1>
        <p
          style={{
            color: "var(--ink-4)",
            fontSize: "0.875rem",
            marginBottom: 32,
          }}
        >
          Click any item to expand and view the full output.
        </p>

        {loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="skeleton"
                style={{ height: 70, borderRadius: 12 }}
              />
            ))}
          </div>
        )}

        {error && (
          <p style={{ color: "#DC2626", fontSize: "0.875rem" }}>{error}</p>
        )}

        {!loading && !error && items.length === 0 && (
          <div style={{ textAlign: "center", padding: "64px 0" }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: "var(--canvas-3)",
                border: "1px solid var(--canvas-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <Clock style={{ width: 20, height: 20, color: "var(--ink-4)" }} />
            </div>
            <p style={{ color: "var(--ink-4)", fontSize: "0.9rem" }}>
              No generations yet. Head to the workspace to create your first
              piece.
            </p>
          </div>
        )}

        {!loading && items.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {items.map((item) => (
              <HistoryItem key={item._id} item={item} onDelete={handleDelete} />
            ))}
          </div>
        )}

        <style>{`.prose-output h1,.prose-output h2,.prose-output h3{font-family:'Cormorant Garamond',serif;color:var(--ink);margin:0.8rem 0 0.4rem;} .prose-output p{margin-bottom:0.6rem;} .prose-output strong{color:var(--ink);font-weight:600;} .prose-output ul,.prose-output ol{padding-left:1.2rem;margin-bottom:0.6rem;}`}</style>
      </main>
    </div>
  );
}

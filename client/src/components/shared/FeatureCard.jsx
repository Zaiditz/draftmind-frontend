function FeatureCard({ icon, title, description }) {
  return (
    <div className="card-light" style={{ padding: "28px 24px" }}>
      <div style={{ marginBottom: 16 }}>{icon}</div>
      <h3 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "1.1rem", fontWeight: 600,
        color: "var(--ink)", marginBottom: 10, letterSpacing: "-0.01em",
      }}>
        {title}
      </h3>
      <p style={{ color: "var(--ink-3)", fontSize: "0.875rem", lineHeight: 1.7 }}>
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;

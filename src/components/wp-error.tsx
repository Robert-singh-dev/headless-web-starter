import Link from "next/link";

export function WordPressErrorCard({ message }: { message: string }) {
  return (
    <section style={{ padding: "48px 16px" }}>
      <div
        style={{
          background: "#fff",
          border: "1px solid #f1c6c6",
          borderRadius: 16,
          padding: 32,
          maxWidth: 720,
          margin: "0 auto",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#b91c1c",
          }}
        >
          WordPress API Error
        </p>
        <h2 style={{ fontSize: "1.6rem", marginTop: 10, marginBottom: 10 }}>
          Unable to reach WordPress REST API
        </h2>
        <p style={{ margin: 0, color: "#4b5563", lineHeight: 1.6 }}>{message}</p>
        <div style={{ marginTop: 20 }}>
          <Link
            href="/"
            style={{
              display: "inline-block",
              padding: "10px 18px",
              borderRadius: 8,
              background: "#111827",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Retry Home
          </Link>
        </div>
      </div>
    </section>
  );
}

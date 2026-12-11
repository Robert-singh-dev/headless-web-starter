import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ padding: "64px 16px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <h1 style={{ marginTop: 0 }}>404 — Page not found</h1>
        <p style={{ color: "#4b5563", lineHeight: 1.6 }}>
          The requested page could not be found.
        </p>
        <p style={{ marginTop: 20 }}>
          <Link href="/" style={{ fontWeight: 600 }}>
            Back to Home
          </Link>
        </p>
      </div>
    </section>
  );
}

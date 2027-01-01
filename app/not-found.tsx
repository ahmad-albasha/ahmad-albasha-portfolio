import Link from "next/link";

// Fallback for requests that never reach a locale (the proxy normally redirects them).
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body style={{ background: "#e4ebea", color: "#12201f", fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        <main style={{ textAlign: "center" }}>
          <h1 style={{ fontWeight: 500 }}>Page not found</h1>
          <Link href="/" style={{ color: "#ac2b0f" }}>
            Back to home
          </Link>
        </main>
      </body>
    </html>
  );
}

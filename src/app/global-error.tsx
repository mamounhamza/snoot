"use client";

/** Shown only when the page frame itself breaks, so it can't use anything from it. */
export default function GlobalError() {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeContent: "center", gap: 16, padding: 24, background: "#ffd84a", color: "#1c1410", fontFamily: "Helvetica, Arial, sans-serif", textAlign: "center" }}>
        <title>Something broke</title>
        <h1 style={{ margin: 0, fontSize: 40 }}>Something broke on our side</h1>
        <p style={{ margin: 0, fontSize: 18 }}>Your list is safe. Try loading the page again.</p>
        <button type="button" onClick={() => window.location.reload()} style={{ justifySelf: "center", minHeight: 48, padding: "0 24px", border: 0, borderRadius: 14, background: "#1c1410", color: "#fff", font: "inherit", fontWeight: "bold" }}>Try again</button>
      </body>
    </html>
  );
}

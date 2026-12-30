import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false },
};

export default function OfflinePage() {
  return (
    <section style={{ minHeight: "70vh", display: "grid", placeContent: "center", textAlign: "center", padding: 24 }}>
      <h1>You’re offline</h1>
      <p>Check your internet connection, then try again.</p>
      <p><a href="/">Go to home page</a></p>
    </section>
  );
}

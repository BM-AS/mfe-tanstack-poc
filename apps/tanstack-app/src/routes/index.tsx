import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: AppHome,
});

function AppHome() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>🚀 TanStack Start App (Child MFE)</h1>
      <p>
        This is the TanStack Start microfrontend, mounted at <code>/app</code>.
      </p>
      <p>
        Rendered on:{" "}
        {typeof window === "undefined" ? "Server (SSR)" : "Client (Hydrated)"}
      </p>
      <nav>
        <a href="/" style={{ color: "blue", textDecoration: "underline" }}>
          ← Back to Next.js Default App (/)
        </a>
      </nav>
    </main>
  );
}

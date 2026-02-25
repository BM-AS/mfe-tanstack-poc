export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>🏠 Default App (Next.js)</h1>
      <p>This is the default microfrontend, handling all routes except <code>/app/*</code>.</p>
      <nav>
        <a href="/app" style={{ color: "blue", textDecoration: "underline" }}>
          → Go to TanStack Start App (/app)
        </a>
      </nav>
    </main>
  );
}

import { getBackendReadiness } from "@/lib/api";

export default async function Home() {
  const readiness = await getBackendReadiness();

  return (
    <main>
      <article className="card">
        <h1>AI Knowledge Assistant</h1>
        <p className="version">v0.1 Foundation skeleton.</p>

        <section>
          <h2>Backend connectivity</h2>
          {readiness.error ? (
            <p className="error">Could not reach backend: {readiness.error}</p>
          ) : (
            <div className="entries">
              <p>
                Reachable: <strong>{readiness.ok ? "yes" : "no"}</strong>
              </p>
              <p>
                Status: <code>{readiness.data?.status}</code>
              </p>
              {readiness.data?.database && (
                <p>
                  Database: <code>{readiness.data.database}</code>
                </p>
              )}
              <span className={readiness.ok ? "stamp" : "stamp no"} aria-hidden="true">
                {readiness.data?.status}
              </span>
            </div>
          )}
        </section>
      </article>
    </main>
  );
}

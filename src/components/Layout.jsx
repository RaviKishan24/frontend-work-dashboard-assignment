import { useEffect, useState } from "react";

function Layout({ clients, children }) {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-page text-ink lg:flex">
      <aside className="hidden w-60 shrink-0 flex-col bg-side p-4 text-side-ink lg:sticky lg:top-0 lg:flex lg:h-screen lg:overflow-y-auto">
        <h2 className="mb-6 text-xl font-semibold">Wyrd / tracker</h2>
        <a href="#" className="nav-link-active">
          All work
        </a>
        <p className="mt-6 mb-2 px-3 text-xs text-side-muted">CLIENTS</p>
        {clients.map((client) => (
          <a key={client.name} href="#" className="nav-link">
            {client.name}
          </a>
        ))}
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-9">
        <div className="mb-4 flex justify-end">
          <button onClick={() => setDark(!dark)} className="btn px-3 text-sm">
            {dark ? "Light theme" : "Dark theme"}
          </button>
        </div>

        {children}
      </main>
    </div>
  );
}

export default Layout;
function Layout({ clients, children }) {
  return (
    <div className="min-h-screen bg-stone-100 text-slate-900 lg:flex">
      <aside className="hidden w-60 shrink-0 flex-col bg-slate-900 p-4 text-stone-200 lg:flex">
        <h2 className="mb-6 text-xl font-semibold">Wyrd / tracker</h2>
        <a href="#" className="rounded-lg bg-stone-100 px-3 py-2 font-semibold text-slate-900">
          All work
        </a>
        <p className="mt-6 mb-2 px-3 text-xs tracking-wider text-stone-400">CLIENTS</p>
        {clients.map((client) => (
          <a key={client.name} href="#" className="rounded-lg px-3 py-2 hover:bg-slate-800">
            {client.name}
          </a>
        ))}
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-9">{children}</main>
    </div>
  );
}

export default Layout;
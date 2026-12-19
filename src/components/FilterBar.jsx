function FilterBar({
  search, setSearch,
  status, setStatus,
  priority, setPriority,
  client, setClient,
  clients, shown, total, onReset,
}) {
  return (
    <section className="mt-10">
      <h2 className="section-title">All work</h2>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <label className="col-span-2 text-sm font-semibold">
          Search
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Title, ID, brand or owner"
            className="field"
          />
        </label>

        <label className="text-sm font-semibold">
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="field">
            <option value="all">All</option>
            <option value="todo">To do</option>
            <option value="in_progress">In progress</option>
            <option value="client_review">Client review</option>
            <option value="blocked">Blocked</option>
            <option value="done">Done</option>
          </select>
        </label>

        <label className="text-sm font-semibold">
          Priority
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className="field">
            <option value="all">All</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
        </label>

        <label className="text-sm font-semibold">
          Client
          <select value={client} onChange={(e) => setClient(e.target.value)} className="field">
            <option value="all">All</option>
            {clients.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-3 flex items-center gap-4 text-sm">
        <span className="text-muted">
          Showing {shown} of {total} jobs
        </span>
        <button onClick={onReset} className="link-btn">
          Reset filters
        </button>
      </div>
    </section>
  );
}

export default FilterBar;
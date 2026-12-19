const statusLabels = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

function WorkList({ items, people, today, onReset }) {
  if (items.length === 0) {
    return (
      <div className="card mt-4 p-8 text-center">
        <p className="text-lg font-semibold">No work items found</p>
        <p className="mb-4 text-muted">
          Try changing your search or filters to find work.
        </p>
        <button onClick={onReset} className="btn">
          Reset filters
        </button>
      </div>
    );
  }

  function Owners({ owners }) {
    return (
      <div className="flex gap-1">
        {owners.map((initials) => {
          const person = people.find((p) => p.initials === initials);
          return (
            <span
              key={initials}
              title={person ? `${person.name} · ${person.role}` : initials}
              className="avatar"
            >
              {initials}
            </span>
          );
        })}
      </div>
    );
  }

  function dueText(item) {
    const late = item.status !== "done" && item.due < today;
    return (
      <span className={late ? "font-bold text-danger-text" : ""}>
        {item.due}
        {late && " · overdue"}
      </span>
    );
  }

  return (
    <div className="mt-4">
      <div className="card hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-2 text-muted">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Job</th>
              <th className="p-3">Status</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Owners</th>
              <th className="p-3">Due</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-3 text-xs text-muted">{item.id}</td>
                <td className="p-3">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-muted">
                    {item.client} · {item.brand} · {item.type}
                  </p>
                </td>
                <td className="p-3">
                  <span className={`chip status-${item.status}`}>
                    {statusLabels[item.status]}
                  </span>
                </td>
                <td className="p-3 capitalize">{item.priority}</td>
                <td className="p-3">
                  <Owners owners={item.owners} />
                </td>
                <td className="p-3">{dueText(item)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {items.map((item) => (
          <article key={item.id} className="card p-4">
            <div className="flex justify-between text-sm">
              <span className="text-xs text-muted">{item.id}</span>
              {dueText(item)}
            </div>
            <h3 className="mt-1 font-semibold">{item.title}</h3>
            <p className="text-sm text-muted">
              {item.client} · {item.brand} · {item.type}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`chip status-${item.status}`}>
                  {statusLabels[item.status]}
                </span>
                <span className="text-sm capitalize">{item.priority}</span>
              </div>
              <Owners owners={item.owners} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default WorkList;
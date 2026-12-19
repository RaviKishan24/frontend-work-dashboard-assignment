import { useState } from "react";

const statusLabels = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

function NeedAttention({ items, people, today }) {
  const [showAll, setShowAll] = useState(false);

  // Sort within the list so the top items are the most urgent by due date
  const sorted = [...items].sort((a, b) => a.due.localeCompare(b.due));
  const visibleItems = showAll ? sorted : sorted.slice(0, 6);

  return (
    <section className="mt-8">
      <h2 className="section-title">Needs attention ({sorted.length})</h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {visibleItems.map((item) => {
          const days = Math.round(
            (new Date(item.due) - new Date(today)) / 86400000,
          );

          let dueText = `Due in ${days} day${days === 1 ? "" : "s"}`;
          let dueColor = "due-later";

          if (days < 0) {
            dueText = `${-days} day${days === -1 ? "" : "s"} overdue`;
            dueColor = "due-late";
          } else if (days === 0) {
            dueText = "Due today";
            dueColor = "due-today";
          }

          return (
            <article key={item.id} className="card-alert p-4">
              <div className="flex justify-between">
                <span className="text-xs text-muted">{item.id}</span>
                <span className={`badge ${dueColor}`}>{dueText}</span>
              </div>
              <h3 className="mt-2 font-semibold">{item.title}</h3>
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

                <div className="flex gap-1">
                  {item.owners.map((initials) => {
                    const person = people.find((p) => p.initials === initials);
                    return (
                      <span
                        key={initials}
                        title={person ? person.name : initials}
                        className="avatar"
                      >
                        {initials}
                      </span>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {sorted.length > 6 && (
        <button onClick={() => setShowAll(!showAll)} className="btn mt-4">
          {showAll ? "Show fewer" : `Show all ${sorted.length}`}
        </button>
      )}
    </section>
  );
}

export default NeedAttention;
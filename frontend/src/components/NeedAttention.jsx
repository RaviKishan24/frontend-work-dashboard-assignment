const statusLabels = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

const statusStyles = {
  todo: "bg-stone-200 text-stone-800",
  in_progress: "bg-sky-100 text-sky-900",
  client_review: "bg-teal-100 text-teal-900",
  blocked: "bg-purple-100 text-purple-900",
  done: "bg-green-100 text-green-900",
};

const priorityStyles = {
  low: "text-stone-600",
  normal: "text-stone-600",
  high: "font-semibold text-amber-800",
  urgent: "font-bold text-red-700",
};

function NeedAttention({ items, people, today }) {
  return (
    <section aria-label="Needs attention" className="mt-8">
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3">
        <h2 className="text-2xl font-semibold">Needs attention</h2>
        <span className="text-stone-600">
          {items.length} jobs · overdue and blocked first
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((item) => {
          const days = Math.round(
            (new Date(item.due) - new Date(today)) / 86400000,
          );

          let dueLabel = `Due in ${days} days`;
          let dueStyle = "bg-stone-200 text-stone-800";

          if (days < 0) {
            dueLabel = `${-days} day${days === -1 ? "" : "s"} overdue`;
            dueStyle = "bg-red-700 text-white";
          } else if (days === 0) {
            dueLabel = "Due today";
            dueStyle = "bg-amber-200 text-amber-950";
          }

          return (
            <article
              key={item.id}
              className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-stone-600">{item.id}</span>
                <span className={`rounded-md px-2.5 py-1 text-xs font-bold ${dueStyle}`}>
                  {dueLabel}
                </span>
              </div>

              <div>
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="text-sm text-stone-600">
                  {item.client} · {item.brand}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[item.status]}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {statusLabels[item.status]}
                  </span>
                  <span className={`text-sm capitalize ${priorityStyles[item.priority]}`}>
                    {item.priority}
                  </span>
                </div>

                <div className="flex pl-2">
                  {item.owners.map((initials) => {
                    const person = people.find((p) => p.initials === initials);
                    return (
                      <span
                        key={initials}
                        title={person ? `${person.name} · ${person.role}` : initials}
                        className="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-red-50 bg-indigo-800 text-[10px] font-bold text-white"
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
    </section>
  );
}

export default NeedAttention;
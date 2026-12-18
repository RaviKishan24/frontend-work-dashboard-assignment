function SummaryCards({ overdue, blocked, dueSoon, inProgress }) {
  const cards = [
    { label: "Overdue", value: overdue, hint: "past due, not done", style: "bg-red-700 text-white border-red-700" },
    { label: "Blocked", value: blocked, hint: "waiting on someone", style: "bg-white text-slate-900 border-stone-300" },
    { label: "Due this week", value: dueSoon, hint: "next 7 days", style: "bg-white text-slate-900 border-stone-300" },
    { label: "In progress", value: inProgress, hint: "being worked on", style: "bg-white text-slate-900 border-stone-300" },
  ];

  return (
    <section aria-label="Overview" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className={`rounded-2xl border p-4 ${card.style}`}>
          <p className="font-semibold">{card.label}</p>
          <p className="text-4xl font-semibold">{card.value}</p>
          <p className="text-sm opacity-80">{card.hint}</p>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;
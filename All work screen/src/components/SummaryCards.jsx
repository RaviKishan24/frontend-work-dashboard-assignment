function SummaryCards({ overdue, blocked, dueSoon, inProgress }) {
  const cards = [
    { label: "Overdue", value: overdue, hint: "past due, not done", style: "bg-danger text-danger-ink border-danger" },
    { label: "Blocked", value: blocked, hint: "waiting on someone", style: "" },
    { label: "Due this week", value: dueSoon, hint: "next 7 days", style: "" },
    { label: "In progress", value: inProgress, hint: "being worked on", style: "" },
  ];

  return (
    <section aria-label="Overview" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className={`card rounded-2xl p-4 ${card.style}`}>
          <p className="font-semibold">{card.label}</p>
          <p className="text-4xl font-semibold">{card.value}</p>
          <p className="text-sm opacity-80">{card.hint}</p>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;
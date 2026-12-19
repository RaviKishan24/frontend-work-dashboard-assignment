import { Link } from "react-router-dom";
import { today, clients, projects, invoices, hiring, deals, messages } from "../data/data";
import { useRole } from "../context/RoleContext";
import { StatusTag, TableRow, EmptyState, Alert } from "../components/ui";
import { daysFromToday, dueLabel } from "../utils";

const clientName = (id) => clients.find((c) => c.id === id)?.name ?? "General";


function buildItems() {
  const dated = [
    ...projects
      .filter((p) => p.status !== "done")
      .map((p) => ({ id: p.id, area: "projects", areaLabel: "Projects", title: p.title, sub: clientName(p.clientId), due: p.due, waitingOn: p.waitingOn })),
    ...invoices
      .filter((i) => i.status !== "paid")
      .map((i) => ({ id: i.id, area: "finance", areaLabel: "Finance", title: i.title, sub: clientName(i.clientId), due: i.due, waitingOn: i.waitingOn })),
    ...hiring.map((h) => ({ id: h.id, area: "hiring", areaLabel: "Hiring", title: h.role, sub: `${h.candidate} · ${h.stage}`, due: h.due, waitingOn: h.waitingOn })),
    ...deals.map((d) => ({ id: d.id, area: "sales", areaLabel: "Sales", title: d.title, sub: `${clientName(d.clientId)} · ${d.nextStep}`, due: d.due, waitingOn: d.waitingOn })),
  ].filter((item) => daysFromToday(item.due) <= 1);

  // Clients: the newest message is from the client, so we owe a reply
  const replies = clients
    .map((c) => ({
      c,
      last: messages
        .filter((m) => m.clientId === c.id)
        .sort((a, b) => b.sentAt.localeCompare(a.sentAt))[0],
    }))
    .filter(({ last }) => last?.from === "client")
    .map(({ c, last }) => ({
      id: `reply-${c.id}`,
      area: "clients",
      areaLabel: "Clients",
      title: `Reply to ${last.author}`,
      sub: c.name,
      due: null,
      waitingOn: "us",
    }));

  return [...dated, ...replies].sort((a, b) =>
    (a.due ?? "9999").localeCompare(b.due ?? "9999"),
  );
}

function Group({ title, tone, items }) {
  return (
    <section className="mt-8">
      <h2 className="section-title">
        {title} ({items.length})
      </h2>
      {items.length === 0 ? (
        <EmptyState title="Nothing here" text="You're all caught up." />
      ) : (
        <div className="card overflow-hidden">
          {items.map((item) => (
            <Link key={item.id} to={`/${item.area}`} className="block hover:bg-surface-2">
              <TableRow
                title={item.title}
                sub={item.sub}
                tag={
                  <>
                    <StatusTag>{item.areaLabel}</StatusTag>
                    {item.due && daysFromToday(item.due) < 0 && (
                      <StatusTag tone="late">Overdue</StatusTag>
                    )}
                    <StatusTag tone={tone}>
                      {tone === "us" ? "Waiting on us" : "Waiting on client"}
                    </StatusTag>
                  </>
                }
                due={item.due ? dueLabel(item.due) : "Reply needed"}
              />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

function Home() {
  const { role } = useRole();
  const items = buildItems().filter((item) => role.areas.includes(item.area));
  const onUs = items.filter((i) => i.waitingOn === "us");
  const onClient = items.filter((i) => i.waitingOn === "client");

  return (
    <div>
      <h1 className="page-title">Home</h1>
      <p className="mb-6 text-muted">What needs your attention today · {today}</p>

      <Alert tone={onUs.length ? "warn" : "info"} title={`${items.length} things need attention`}>
        {onUs.length} waiting on us, {onClient.length} waiting on the client.
      </Alert>

      <Group title="Waiting on us" tone="us" items={onUs} />
      <Group title="Waiting on client" tone="client" items={onClient} />
    </div>
  );
}

export default Home;
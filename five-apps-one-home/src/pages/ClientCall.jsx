import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { clients, projects, invoices, hiring, deals, messages } from "../data/data";
import { useRole } from "../context/RoleContext";
import { daysFromToday, dueLabel, money } from "../utils";
import { StatusTag, TableRow, EmptyState } from "../components/ui";

const areaLabels = { projects: "Projects", finance: "Finance", hiring: "Hiring", sales: "Sales" };
const tabAreas = { Projects: "projects", Finance: "finance", Hiring: "hiring", Sales: "sales" };

// Turn items from the four areas into one common shape, for one client
function buildRows(clientId) {
  return [
    ...projects.filter((p) => p.clientId === clientId).map((p) => ({
      id: p.id, area: "projects", title: p.title, sub: p.note || "No notes",
      due: p.due, waitingOn: p.waitingOn, closed: p.status === "done", closedLabel: "Done",
    })),
    ...invoices.filter((i) => i.clientId === clientId).map((i) => ({
      id: i.id, area: "finance", title: i.title, sub: `${money(i.amount)} · ${i.status}`,
      due: i.due, waitingOn: i.waitingOn, closed: i.status === "paid", closedLabel: "Paid",
    })),
    ...hiring.filter((h) => h.clientId === clientId).map((h) => ({
      id: h.id, area: "hiring", title: h.role, sub: `${h.candidate} · ${h.stage}`,
      due: h.due, waitingOn: h.waitingOn, closed: false,
    })),
    ...deals.filter((d) => d.clientId === clientId).map((d) => ({
      id: d.id, area: "sales", title: d.title, sub: `${money(d.value)} · ${d.nextStep}`,
      due: d.due, waitingOn: d.waitingOn, closed: false,
    })),
  ];
}

function when(sentAt) {
  const days = daysFromToday(sentAt.slice(0, 10));
  const day = days === 0 ? "Today" : days === -1 ? "Yesterday" : `${-days} days ago`;
  const time = new Date(sentAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  return `${day}, ${time}`;
}

// showArea = true in the two columns, false inside the tabs
function Row({ item, showArea }) {
  const late = !item.closed && daysFromToday(item.due) < 0;

  let tag;
  if (showArea) {
    tag = <StatusTag>{areaLabels[item.area]}</StatusTag>;
  } else if (item.closed) {
    tag = <StatusTag tone="done">{item.closedLabel}</StatusTag>;
  } else {
    tag = (
      <StatusTag tone={item.waitingOn}>
        {item.waitingOn === "us" ? "Waiting on us" : "Waiting on client"}
      </StatusTag>
    );
  }

  return (
    <TableRow
      title={item.title}
      sub={item.sub}
      tag={<>{late && <StatusTag tone="late">Overdue</StatusTag>}{tag}</>}
      due={item.closed ? "" : dueLabel(item.due)}
    />
  );
}

function Column({ title, items }) {
  return (
    <section>
      <h2 className="section-title">{title} ({items.length})</h2>
      {items.length === 0 ? (
        <EmptyState title="Nothing here" text="No open items for this client." />
      ) : (
        <div className="card overflow-hidden">
          {items.map((item) => <Row key={item.id} item={item} showArea />)}
        </div>
      )}
    </section>
  );
}

function ClientCall() {
  const { id } = useParams();
  const { role } = useRole();
  const [tab, setTab] = useState("Projects");

  const client = clients.find((c) => c.id === id);

  if (!role.areas.includes("clients")) {
    return <EmptyState title="Clients is not part of your workspace" text="Ask a studio lead if you need access." />;
  }
  if (!client) {
    return <EmptyState title="Client not found" text="Go back to the client list and pick one." />;
  }

  const rows = buildRows(id).filter((r) => role.areas.includes(r.area));
  const open = rows.filter((r) => !r.closed);
  const onUs = open.filter((r) => r.waitingOn === "us");
  const onClient = open.filter((r) => r.waitingOn === "client");

  const thread = messages
    .filter((m) => m.clientId === id)
    .sort((a, b) => b.sentAt.localeCompare(a.sentAt));
  const lastClientMsg = thread.find((m) => m.from === "client");
  const needsReply = thread[0]?.from === "client";

  // tabs the role can see, plus Messages
  const tabs = [...Object.keys(tabAreas).filter((t) => role.areas.includes(tabAreas[t])), "Messages"];
  const activeTab = tabs.includes(tab) ? tab : tabs[0];
  const tabRows = rows.filter((r) => r.area === tabAreas[activeTab]);

  return (
    <div>
      <Link to="/clients" className="text-sm text-muted underline">← All clients</Link>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="page-title">{client.name}</h1>
        <StatusTag tone="late">Call in 10 minutes</StatusTag>
      </div>
      <p className="mb-4 text-muted">Contact: {client.contact}</p>

      {/* 1. Last thing the client said: always at the top */}
      <section aria-label="Last client message" className="card p-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <h2 className="font-semibold">Last thing {client.contact} said</h2>
          {lastClientMsg && <span className="text-sm text-muted">{when(lastClientMsg.sentAt)}</span>}
          {lastClientMsg && (
            needsReply
              ? <StatusTag tone="us">Waiting on us: reply needed</StatusTag>
              : <StatusTag tone="client">We replied, waiting on client</StatusTag>
          )}
        </div>
        <p className="text-lg">
          {lastClientMsg ? lastClientMsg.text : "No messages from this client yet."}
        </p>
      </section>

      {/* 2. What is waiting on whom */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Column title="Waiting on us" items={onUs} />
        <Column title="Waiting on client" items={onClient} />
      </div>

      {/* 3. Full detail by area */}
      <section className="mt-10">
        <h2 className="section-title">Everything for {client.name}</h2>
        <Tabs tabs={tabs} active={activeTab} onChange={setTab} />

        <div className="mt-3">
          {activeTab === "Messages" ? (
            thread.length === 0 ? (
              <EmptyState title="No messages yet" text="Messages with this client will show here." />
            ) : (
              <div className="card overflow-hidden">
                {thread.map((m) => (
                  <div key={m.id} className="border-t px-4 py-3 first:border-t-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <b>{m.author}</b>
                      <StatusTag>{m.from === "client" ? "Client" : "Us"}</StatusTag>
                      <span className="text-muted">{when(m.sentAt)}</span>
                    </div>
                    <p className="mt-1">{m.text}</p>
                  </div>
                ))}
              </div>
            )
          ) : tabRows.length === 0 ? (
            <EmptyState
              title={`No ${activeTab.toLowerCase()} for ${client.name}`}
              text="Nothing is linked to this client yet."
            />
          ) : (
            <div className="card overflow-hidden">
              {tabRows.map((item) => <Row key={item.id} item={item} showArea={false} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ClientCall;
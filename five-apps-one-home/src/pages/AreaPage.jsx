import { useState } from "react";
import { useParams } from "react-router-dom";
import { navItems } from "../data/nav";
import { projects, invoices, hiring, deals } from "../data/data";
import { useRole } from "../context/RoleContext";
import { daysFromToday, dueLabel, money, clientName } from "../utils";
import { StatusTag, TableRow, EmptyState, Tabs } from "../components/ui";

// One common row shape for every area
const builders = {
  projects: () =>
    projects.map((p) => ({
      id: p.id, title: p.title,
      sub: `${clientName(p.clientId)} · ${p.owner}${p.note ? " · " + p.note : ""}`,
      due: p.due, waitingOn: p.waitingOn, closed: p.status === "done", closedLabel: "Done",
    })),
  finance: () =>
    invoices.map((i) => ({
      id: i.id, title: i.title,
      sub: `${clientName(i.clientId)} · ${money(i.amount)} · ${i.status}`,
      due: i.due, waitingOn: i.waitingOn, closed: i.status === "paid", closedLabel: "Paid",
    })),
  hiring: () =>
    hiring.map((h) => ({
      id: h.id, title: h.role,
      sub: `${h.candidate} · ${h.stage} · ${h.owner}`,
      due: h.due, waitingOn: h.waitingOn, closed: false,
    })),
  sales: () =>
    deals.map((d) => ({
      id: d.id, title: d.title,
      sub: `${clientName(d.clientId)} · ${money(d.value)} · ${d.nextStep}`,
      due: d.due, waitingOn: d.waitingOn, closed: false,
    })),
};

const filterTabs = ["All", "Waiting on us", "Waiting on client"];

function AreaPage() {
  const { area } = useParams();
  const { role } = useRole();
  const [filter, setFilter] = useState("All");

  const item = navItems.find((n) => n.key === area);

  if (!item || !builders[area]) {
    return <EmptyState title="Page not found" text="This page doesn't exist." />;
  }

  if (!role.areas.includes(area)) {
    return (
      <EmptyState
        title={`${item.label} is not part of your workspace`}
        text="Ask a studio lead if you need access."
      />
    );
  }

  const all = builders[area]().sort((a, b) => a.due.localeCompare(b.due));
  const shown = all.filter((r) => {
    if (filter === "Waiting on us") return !r.closed && r.waitingOn === "us";
    if (filter === "Waiting on client") return !r.closed && r.waitingOn === "client";
    return true;
  });

  return (
    <div>
      <h1 className="page-title">{item.label}</h1>
      <p className="mb-4 text-muted">{all.length} items</p>

      <Tabs tabs={filterTabs} active={filter} onChange={setFilter} />

      <div className="mt-4">
        {shown.length === 0 ? (
          <EmptyState title="Nothing here" text={`No ${item.label.toLowerCase()} items match "${filter}".`} />
        ) : (
          <div className="card overflow-hidden">
            {shown.map((r) => {
              const late = !r.closed && daysFromToday(r.due) < 0;
              return (
                <TableRow
                  key={r.id}
                  title={r.title}
                  sub={r.sub}
                  tag={
                    <>
                      {late && <StatusTag tone="late">Overdue</StatusTag>}
                      {r.closed ? (
                        <StatusTag tone="done">{r.closedLabel}</StatusTag>
                      ) : (
                        <StatusTag tone={r.waitingOn}>
                          {r.waitingOn === "us" ? "Waiting on us" : "Waiting on client"}
                        </StatusTag>
                      )}
                    </>
                  }
                  due={r.closed ? "" : dueLabel(r.due)}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default AreaPage;
import { useEffect, useState, useMemo } from "react";
import Layout from "../components/Layout";
import SummaryCards from "../components/SummaryCards";
import NeedAttention from "../components/NeedAttention";
import FilterBar from "../components/FilterBar";
import WorkList from "../components/WorkList";

function DashBoard() {
  const [rawItems, setRawItems] = useState([]);
  const [people, setPeople] = useState([]);
  const [clients, setClients] = useState([]);
  const [today, setToday] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [mode, setMode] = useState(
    () => new URLSearchParams(window.location.search).get("mode") ?? "normal",
  );

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [client, setClient] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [workResponse, peopleResponse] = await Promise.all([
          fetch("/data/work-items.json"),
          fetch("/data/people-and-clients.json"),
        ]);

        if (!workResponse.ok || !peopleResponse.ok) {
          throw new Error("Failed to fetch data !!");
        }

        const workData = await workResponse.json();
        const peopleData = await peopleResponse.json();

        setRawItems(workData.items);
        setToday(workData.today);
        setPeople(peopleData.people);
        setClients(peopleData.clients);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const workItems = useMemo(() => {
    if (mode === "empty") return [];
    if (mode === "overloaded") {
      return Array.from({ length: 5 }, (_, i) =>
        rawItems.map((item) => ({ ...item, id: `${item.id}-copy-${i + 1}` })),
      ).flat();
    }
    return rawItems;
  }, [rawItems, mode]);

  function resetFilters() {
    setSearch("");
    setStatus("all");
    setPriority("all");
    setClient("all");
  }

  function changeMode(next) {
    setMode(next);
    const url = new URL(window.location.href);
    if (next === "normal") url.searchParams.delete("mode");
    else url.searchParams.set("mode", next);
    window.history.replaceState(null, "", url);
    resetFilters();
  }

  const overdueItems = workItems.filter(
    (item) => item.status !== "done" && item.due < today,
  );

  const blockedItems = workItems.filter(
    (item) => item.status === "blocked" && item.due >= today,
  );

  const urgentItems = workItems.filter(
    (item) =>
      item.priority === "urgent" &&
      item.status !== "done" &&
      item.status !== "blocked" &&
      item.due >= today,
  );

  const attentionItems = [...overdueItems, ...blockedItems, ...urgentItems];

  const totalJobs = workItems.length;
  const overdueJobs = overdueItems.length;

  const blockedJobs = workItems.filter(
    (item) => item.status === "blocked",
  ).length;

  const dueSoonJobs = workItems.filter((item) => {
    const daysLeft =
      (new Date(item.due) - new Date(today)) / (1000 * 60 * 60 * 24);
    return item.status !== "done" && daysLeft > 0 && daysLeft <= 7;
  }).length;

  const inProgressJobs = workItems.filter(
    (item) => item.status === "in_progress",
  ).length;

  // Keep only the jobs that match ALL the filters, oldest due date first
  const filteredItems = workItems
    .filter((item) => {
      const text =
        `${item.id} ${item.title} ${item.client} ${item.brand} ${item.type} ${item.owners.join(" ")}`.toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (status === "all" || item.status === status) &&
        (priority === "all" || item.priority === priority) &&
        (client === "all" || item.client === client)
      );
    })
    .sort((a, b) => a.due.localeCompare(b.due));

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page text-ink">
        <p>Loading dashboard data…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page p-6 text-center text-ink">
        <div>
          <p className="mb-1 font-semibold">Couldn't load the work tracker.</p>
          <p className="text-sm text-muted">{error}</p>
        </div>
      </div>
    );
  }

  const modes = [
    { key: "normal", label: "Normal (50)" },
    { key: "empty", label: "Empty (0)" },
    { key: "overloaded", label: "5× Overloaded (250, test)" },
  ];

  return (
    <Layout clients={clients}>
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Demo view:</span>
        {modes.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => changeMode(key)}
            aria-pressed={mode === key}
            className={`btn px-3 py-1 text-xs ${
              mode === key ? "border-brand text-brand" : ""
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "overloaded" && (
        <p className="mb-4 rounded-lg border border-danger-line bg-danger-soft p-3 text-sm">
          Test state: 250 cloned jobs. For load testing only.
        </p>
      )}

      <h1 className="page-title mb-1">All work</h1>
      <p className="mb-6 text-muted">
        {totalJobs} jobs across {clients.length} clients · {today}
      </p>

      <SummaryCards
        overdue={overdueJobs}
        blocked={blockedJobs}
        dueSoon={dueSoonJobs}
        inProgress={inProgressJobs}
      />

      {workItems.length > 0 && (
        <NeedAttention items={attentionItems} people={people} today={today} />
      )}

      <FilterBar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
        client={client}
        setClient={setClient}
        clients={clients}
        shown={filteredItems.length}
        total={totalJobs}
        onReset={resetFilters}
      />

      <WorkList
        items={filteredItems}
        people={people}
        today={today}
        onReset={resetFilters}
      />
    </Layout>
  );
}

export default DashBoard;
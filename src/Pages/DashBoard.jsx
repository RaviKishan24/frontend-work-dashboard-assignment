import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import SummaryCards from "../components/SummaryCards";
import NeedAttention from "../components/NeedAttention";
import FilterBar from "../components/FilterBar";
import WorkList from "../components/WorkList";

function DashBoard() {
  const [workItems, setWorkItems] = useState([]);
  const [people, setPeople] = useState([]);
  const [clients, setClients] = useState([]);
  const [today, setToday] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

        setWorkItems(workData.items);

        // // for only testting purpose whend data is 5x
        // const testItems = Array.from({ length: 5 }, (_, index) =>
        //   workData.items.map((item) => ({
        //     ...item,
        //     id: `${item.id}-copy-${index + 1}`,
        //   })),
        // ).flat();

        // setWorkItems(testItems);

        setToday(workData.today);
        setPeople(peopleData.people);
        setClients(peopleData.clients);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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
        `${item.id} ${item.title} ${item.client} ${item.brand} ${item.owners.join(" ")}`.toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (status === "all" || item.status === status) &&
        (priority === "all" || item.priority === priority) &&
        (client === "all" || item.client === client)
      );
    })
    .sort((a, b) => a.due.localeCompare(b.due));

  function resetFilters() {
    setSearch("");
    setStatus("all");
    setPriority("all");
    setClient("all");
  }

  if (loading) return <h1>Loading dashboard data...</h1>;
  if (error) return <h1>{error}</h1>;

  return (
    <Layout clients={clients}>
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

      <NeedAttention items={attentionItems} people={people} today={today} />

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

import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import SummaryCards from "../components/SummaryCards";
import NeedAttention from "../components/NeedAttention";

function DashBoard() {
  const [workItems, setWorkItems] = useState([]);
  const [people, setPeople] = useState([]);
  const [clients, setClients] = useState([]);
  const [today, setToday] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    const daysLeft = (new Date(item.due) - new Date(today)) / (1000 * 60 * 60 * 24);
    return item.status !== "done" && daysLeft > 0 && daysLeft <= 7;
  }).length;

  const inProgressJobs = workItems.filter(
    (item) => item.status === "in_progress",
  ).length;

  if (loading) return <h1>Loading dashboard data...</h1>;
  if (error) return <h1>{error}</h1>;

  return (
    <Layout clients={clients}>
      <h1 className="mb-1 text-3xl font-semibold">All work</h1>
      <p className="mb-6 text-stone-600">
        {totalJobs} jobs across {clients.length} clients · {today}
      </p>

      <SummaryCards
        overdue={overdueJobs}
        blocked={blockedJobs}
        dueSoon={dueSoonJobs}
        inProgress={inProgressJobs}
      />

      <NeedAttention items={attentionItems} people={people} today={today} />
    </Layout>
  );
}

export default DashBoard;
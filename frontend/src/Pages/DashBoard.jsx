import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import SummaryCards from "../components/SummaryCards";

function DashBoard() {

  const [workItems, setWorkItems] = useState([]);
  const [people, setPeople] = useState([]);
  const [clients, setClients] = useState([]);

  const [today, setToday] = useState("");
  //  console.log("the date of today is :",today)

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

  const totalJobs = workItems.length;

  const completedJobs = workItems.filter(
    (item) => item.status === "done",
  ).length;

  const overdueJobs = workItems.filter(
    (item) => item.status !== "done" && item.due < today,
  ).length;

  const blockedJobs = workItems.filter(
    (item) => item.status === "blocked",
  ).length;

  const dueTodayJobs = workItems.filter(
    (item) => item.status !== "done" && item.due === today,
  ).length;

  const dueSoonJobs = workItems.filter((item) => {
    const daysLeft = (new Date(item.due) - new Date(today)) / 86400000;
    return item.status !== "done" && daysLeft > 0 && daysLeft <= 7;
  }).length;

  const urgentJobs = workItems.filter(
    (item) => item.priority === "urgent" && item.status !== "done",
  ).length;

  const inProgressJobs = workItems.filter(
  (item) => item.status === "in_progress",
).length

  if (loading) {
    return <h1>Loading dashboard data...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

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
  </Layout>
  )
}

export default DashBoard

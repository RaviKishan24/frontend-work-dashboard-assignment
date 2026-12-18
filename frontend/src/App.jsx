import { useEffect, useState } from "react";

function App() {
  const [workItems, setWorkItems] = useState([]);
  const [people, setPeople] = useState([]);
  const [clients, setClients] = useState([]);

  const [today, setToday] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("in try block ")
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
  if (loading) {
    return <h1>Loading dashboard data...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  return (
    <div>
      <h1>All Work Dashboard</h1>

      <p>Total Jobs: {workItems.length}</p>
      <p>Total People: {people.length}</p>
      <p>Total Clients: {clients.length}</p>
      <p>Assignment Date: {today}</p>
    </div>
  );
}

export default App;

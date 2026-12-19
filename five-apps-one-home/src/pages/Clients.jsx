    import { Link } from "react-router-dom";
import { clients } from "../data/data";
import { useRole } from "../context/RoleContext";
import { Card, EmptyState } from "../components/ui";

function Clients() {
  const { role } = useRole();

  if (!role.areas.includes("clients")) {
    return <EmptyState title="Clients is not part of your workspace" text="Ask a studio lead if you need access." />;
  }

  return (
    <div>
      <h1 className="page-title">Clients</h1>
      <p className="mb-6 text-muted">Open a client to get ready for a call.</p>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {clients.map((c) => (
          <Card key={c.id} title={c.name}>
            <p className="mb-3 text-sm text-muted">Contact: {c.contact}</p>
            <Link to={`/clients/${c.id}/call`} className="btn btn-primary inline-block">
              Prepare for call
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Clients;
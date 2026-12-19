import { useParams } from "react-router-dom";
import { navItems } from "../data/nav";
import { useRole } from "../context/RoleContext";
import { EmptyState } from "../components/ui";

function AreaPage() {
  const { area } = useParams();
  const { role } = useRole();
  const item = navItems.find((n) => n.key === area);

  if (!item) {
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

  return <h1 className="page-title">{item.label}</h1>;
}

export default AreaPage;
import { createContext, useContext, useState } from "react";

export const roles = {
  lead: {
    label: "Studio lead (all five)",
    areas: ["projects", "clients", "finance", "hiring", "sales"],
  },
  editor: {
    label: "Editor (Projects + Clients)",
    areas: ["projects", "clients"],
  },
};

const RoleContext = createContext();

export function RoleProvider({ children }) {
  const [roleKey, setRoleKey] = useState("lead");

  return (
    <RoleContext.Provider value={{ roleKey, setRoleKey, role: roles[roleKey] }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  return useContext(RoleContext);
}
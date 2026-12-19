import { today, clients } from "./data/data";

export const clientName = (id) => clients.find((c) => c.id === id)?.name ?? "General";

export const daysFromToday = (date) =>
  Math.round((new Date(date) - new Date(today)) / 86400000);

export function dueLabel(date) {
  const d = daysFromToday(date);
  if (d < 0) return `${-d} day${d === -1 ? "" : "s"} overdue`;
  if (d === 0) return "Due today";
  if (d === 1) return "Due tomorrow";
  return `Due in ${d} days`;
}

export const money = (n) => `₹${n.toLocaleString("en-IN")}`;
import { NavLink, Outlet } from "react-router-dom";
import { navItems } from "../data/nav";
import { roles, useRole } from "../context/RoleContext";
import { useTheme } from "../context/ThemeContext";

function NavLinks({ row }) {
  const { role } = useRole();
  const items = navItems.filter((item) => item.always || role.areas.includes(item.key));

  return (
    <nav aria-label="Main" className={row ? "flex gap-1 overflow-x-auto" : "flex flex-col gap-1"}>
      {items.map((item) => (
        <NavLink
          key={item.key}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            `${isActive ? "nav-link-active" : "nav-link"} block whitespace-nowrap`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

function RoleSwitch() {
  const { roleKey, setRoleKey } = useRole();
  return (
    <label className="text-xs text-side-muted">
      Viewing as
      <select value={roleKey} onChange={(e) => setRoleKey(e.target.value)} className="field">
        {Object.entries(roles).map(([key, r]) => (
          <option key={key} value={key}>{r.label}</option>
        ))}
      </select>
    </label>
  );
}

function Layout() {
  const { dark, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-page text-ink lg:flex">
      {/* Phone and tablet: top bar */}
      <header className="bg-side p-3 text-side-ink lg:hidden">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-lg font-semibold">One home</span>
          <button onClick={toggle} className="btn px-3 py-1 text-sm">
            {dark ? "Light" : "Dark"}
          </button>
        </div>
        <NavLinks row />
        <div className="mt-3"><RoleSwitch /></div>
      </header>

      {/* Laptop: fixed sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col gap-6 bg-side p-4 text-side-ink lg:sticky lg:top-0 lg:flex lg:h-screen lg:overflow-y-auto">
        <h2 className="text-xl font-semibold">One home</h2>
        <NavLinks />
        <div className="mt-auto flex flex-col gap-3">
          <RoleSwitch />
          <NavLink to="/design-system" className="nav-link block text-sm">Design system</NavLink>
          <button onClick={toggle} className="btn text-sm">
            {dark ? "Light theme" : "Dark theme"}
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-9">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
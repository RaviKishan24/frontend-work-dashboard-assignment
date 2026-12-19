export function Button({ variant = "outline", className = "", ...props }) {
  return (
    <button
      className={`btn ${variant === "primary" ? "btn-primary" : ""} ${className}`}
      {...props}
    />
  );
}

export function Input({ label, ...props }) {
  return (
    <label className="text-sm font-semibold">
      {label}
      <input className="field" {...props} />
    </label>
  );
}

// tone: client | us | late | done | neutral
export function StatusTag({ tone = "neutral", children }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export function Card({ title, children }) {
  return (
    <div className="card p-4">
      {title && <h3 className="mb-2 font-semibold">{title}</h3>}
      {children}
    </div>
  );
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div role="tablist" className="flex gap-4 border-b">
      {tabs.map((tab) => (
        <button
          key={tab}
          role="tab"
          aria-selected={active === tab}
          onClick={() => onChange(tab)}
          className={`-mb-px cursor-pointer border-b-2 px-1 pb-2 font-semibold ${
            active === tab ? "border-brand text-ink" : "border-transparent text-muted"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="card p-8 text-center">
      <p className="text-lg font-semibold">{title}</p>
      <p className="mb-4 text-muted">{text}</p>
      {action}
    </div>
  );
}

// tone: info | warn | danger
export function Alert({ tone = "info", title, children }) {
  return (
    <div role="alert" className={`alert alert-${tone}`}>
      <p className="font-semibold">{title}</p>
      <p className="text-sm">{children}</p>
    </div>
  );
}

export function TableRow({ title, sub, tag, due }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 first:border-t-0">
      <div>
        <p className="font-semibold">{title}</p>
        {sub && <p className="text-sm text-muted">{sub}</p>}
      </div>
      <div className="flex items-center gap-3">
        {tag}
        <span className="text-sm text-muted">{due}</span>
      </div>
    </div>
  );
}
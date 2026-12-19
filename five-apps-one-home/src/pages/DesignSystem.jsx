import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import {
  Button,
  Input,
  StatusTag,
  Card,
  Tabs,
  EmptyState,
  Alert,
  TableRow,
} from "../components/ui";
import { Link } from "react-router-dom";

const colors = [
  ["page", "--page"],
  ["surface", "--surface"],
  ["surface-2", "--surface-2"],
  ["ink", "--ink"],
  ["muted", "--muted"],
  ["line", "--line"],
  ["brand", "--brand"],
  ["danger", "--danger"],
  ["warn", "--warn"],
  ["done", "--done-bg"],
];

const typeScale = [
  ["text-3xl font-semibold", "Page title · 30px"],
  ["text-2xl font-semibold", "Section title · 24px"],
  ["text-base font-semibold", "Card title · 16px"],
  ["text-sm", "Body · 14px"],
  ["text-xs", "Caption · 12px"],
];

const spacing = [
  [4, "1"],
  [8, "2"],
  [12, "3"],
  [16, "4"],
  [24, "6"],
  [32, "8"],
];

function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  );
}

function DesignSystem() {
  const { dark, toggle } = useTheme();
  const [tab, setTab] = useState("Projects");

  return (
    <div>
      <div className="mx-auto max-w-4xl">
        <h1 className="page-title">Design system</h1>
        <p className="mt-1 text-muted">
          Every screen in this app uses only what is on this page.
        </p>

        <Section title="Colors">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {colors.map(([name, variable]) => (
              <div key={name}>
                <div
                  className="h-12 rounded-lg border"
                  style={{ background: `var(${variable})` }}
                />
                <p className="mt-1 text-sm font-semibold">{name}</p>
                <p className="text-xs text-muted">{variable}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Type scale">
          <div className="card divide-y p-4">
            {typeScale.map(([cls, label]) => (
              <p key={label} className={`py-2 ${cls}`}>
                {label}
              </p>
            ))}
          </div>
        </Section>

        <Section title="Spacing">
          <div className="card flex flex-col gap-2 p-4">
            {spacing.map(([px, step]) => (
              <div key={px} className="flex items-center gap-3 text-sm">
                <div className="h-4 rounded bg-brand" style={{ width: px }} />
                <span>
                  {px}px · step {step}
                </span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Components">
          <div className="flex flex-col gap-6">
            <Card title="Button">
              <div className="flex gap-2">
                <Button variant="primary">Primary</Button>
                <Button>Outline</Button>
              </div>
            </Card>

            <Card title="Input">
              <Input label="Search" placeholder="Client, project or invoice" />
            </Card>

            <Card title="Status tag">
              <div className="flex flex-wrap gap-2">
                <StatusTag tone="client">Waiting on client</StatusTag>
                <StatusTag tone="us">Waiting on us</StatusTag>
                <StatusTag tone="late">Overdue</StatusTag>
                <StatusTag tone="done">Done</StatusTag>
                <StatusTag>Draft</StatusTag>
              </div>
            </Card>

            <Card title="Tabs">
              <Tabs
                tabs={["Projects", "Finance", "Hiring"]}
                active={tab}
                onChange={setTab}
              />
              <p className="mt-3 text-sm text-muted">Selected: {tab}</p>
            </Card>

            <div>
              <h3 className="mb-2 font-semibold">Table row</h3>
              <div className="card">
                <TableRow
                  title="Chai launch film"
                  sub="Sunrise Foods"
                  tag={<StatusTag tone="client">Waiting on client</StatusTag>}
                  due="16 Dec"
                />
                <TableRow
                  title="EV teaser colour grade"
                  sub="Kestrel Motors"
                  tag={<StatusTag tone="us">Waiting on us</StatusTag>}
                  due="21 Dec"
                />
              </div>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Alert</h3>
              <div className="flex flex-col gap-2">
                <Alert tone="danger" title="Invoice overdue">
                  Invoice 2041 is 8 days past due.
                </Alert>
                <Alert tone="warn" title="Waiting on client">
                  The end card needs approval.
                </Alert>
                <Alert tone="info" title="Heads up">
                  Your call with Sunrise Foods is in 10 minutes.
                </Alert>
              </div>
            </div>

            <EmptyState
              title="Nothing needs attention"
              text="You're all caught up for today."
              action={<Button>Refresh</Button>}
            />
          </div>
        </Section>
      </div>
    </div>
  );
}

export default DesignSystem;

# All Work — Dashboard Redesign

Redesigned **All work** screen for the Wyrd Media Labs work tracker (50 jobs across 5 clients). Built with React, Vite, and Tailwind CSS v4.

- **Live:** https://frontend-work-dashboard-assignment.vercel.app

## The three questions this screen answers

1. **What needs my attention right now?** Overdue, blocked, and urgent work is pulled into a "Needs attention" section at the top, with overdue jobs marked in red and sorted first.
2. **What work is due next?** Summary cards show counts for overdue, blocked, due this week, and in progress; the full list sorts by due date ascending.
3. **Who owns the work, and for which client?** Each job shows owner initials with name/role tooltips, plus client, brand, and work type. The client filter and sidebar make per-client views one click away.

## What I removed, grouped, and moved

- **Grouped** — overdue, blocked, and urgent work into a single "Needs attention" section at the top, deduplicated so an item can't appear twice. This answers question 1 in under 5 seconds.
- **Grouped** — the four summary metrics (overdue, blocked, due this week, in progress) at the very top as cards, all computed from the loaded data, not hard-coded.
- **Moved** — search and filters below the attention section, so the most urgent information appears first; the full list sits at the bottom for browsing.
- **Moved** — status and priority next to each other as chips, so a job's state is scannable rather than read as prose.
- **Kept** — every original field (ID, title, client, brand, type, status, priority, owners, due date) remains visible in the list or behind a tooltip. Nothing was dropped.
- **Removed** — nothing that the person opening the screen at 10 AM needs.

## Demo states

The page supports three states, switchable from the demo control at the top:

- **Normal** — the 50 supplied jobs.
- **Empty** — a zero-job state, also reachable naturally by filtering.
- **5× Overloaded** — 250 cloned jobs, clearly marked as a test state.

## How I used AI

- **AI tools used:** [Claude / ChatGPT / etc.]
- **Helped with:** [e.g. planning the layout hierarchy, reviewing my React component structure, explaining the overdue-due-date logic and Tailwind v4 custom-variant setup, and reviewing code before commits.]
- **Not AI-generated:** [e.g. the data logic, component structure, design decisions and final code were written and verified by me; AI was used for review and explanation.]

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build
npm run preview
# The Sales Brain — Dashboard Homepage

AI Sales Automation dashboard built with Next.js 14, Tailwind CSS, and Recharts.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — Obsidian dark theme
- **Recharts** — Email activity bar chart
- **Lucide React** — Icons
- **Space Grotesk** — Display font
- **JetBrains Mono** — Data/metric font

## Structure

```
app/
  page.tsx          ← Dashboard homepage
  layout.tsx        ← Root layout + fonts
  globals.css       ← Theme, animations, base styles

components/dashboard/
  Sidebar.tsx       ← Nav sidebar with agent status
  TopBar.tsx        ← Top bar with live clock
  StatCards.tsx     ← 6 KPI metric cards
  PipelineFunnel.tsx← Lead pipeline funnel bars
  EmailChart.tsx    ← Sent vs replies bar chart
  LeadsTable.tsx    ← Filterable leads table
  AgentFeed.tsx     ← Real-time AI agent activity log
  FollowUps.tsx     ← Urgent follow-ups widget

lib/
  mockData.ts       ← All mock leads, stats, agent logs
```

## Connecting Real Data

Replace `lib/mockData.ts` values with API calls to:
- **Apollo.io** — Lead fetching
- **n8n webhooks** — Agent status & activity log
- **Gmail API** — Email sent/reply counts
- **Calendly** — Meeting bookings

## Design Tokens

| Token | Value | Use |
|-------|-------|-----|
| Obsidian 900 | `#0D0F14` | Page background |
| Obsidian 700 | `#1A1D26` | Card backgrounds |
| Violet Primary | `#7B5CF0` | Primary accent, AI elements |
| Amber Hot | `#F59E0B` | Hot leads, urgent alerts |
| Teal Signal | `#2DD4BF` | Positive metrics, replies |

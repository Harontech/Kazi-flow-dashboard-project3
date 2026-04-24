# KaziFlow Dashboard

KaziFlow Dashboard is a polished web app interface for a workflow platform that helps teams manage requests, approvals, capacity, and delivery from one clear control room.

This project was built as the product-side companion to the KaziFlow SaaS landing page. The goal was to show real frontend UI depth through dashboards, tables, stateful views, filters, charts, and a more structured application layout.

## Overview

KaziFlow Dashboard is designed for fast-moving delivery teams such as agencies, internal operations teams, consultants, and service businesses. It presents the kind of product interface a team lead or delivery manager could use to monitor work, spot delays, and keep handoffs moving.

The interface focuses on:

- Workflow visibility
- Approval tracking
- Capacity monitoring
- Delivery readiness
- Product-style navigation and interaction

## Project Goals

- Build a product UI that feels production-ready instead of decorative
- Show stronger frontend capability beyond marketing websites
- Design a believable companion app for the KaziFlow brand
- Keep the interface clean, responsive, and easy to scan
- Use meaningful interactivity without adding unnecessary complexity

## Features

- Responsive app-style layout with sidebar navigation
- Search field and top action area
- Interactive time-range switching for KPI cards
- Delivery trend chart with supporting metrics
- Tabbed workflow board views for delivery, approvals, and capacity
- Active work table with status and priority indicators
- Client health and approval monitoring side panels
- Automation and activity sections that make the product feel real

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- SVG brand asset

No frameworks or build tools are required.

## Folder Structure

```text
KaziFlow Dashboard/
|-- assets/
|   `-- icons/
|       `-- kaziflow-mark.svg
|-- css/
|   `-- styles.css
|-- js/
|   `-- app.js
|-- index.html
`-- README.md
```

## Key UI Areas

- `Overview hero`: high-level dashboard summary and AI daily brief
- `Metrics grid`: KPI cards for delivery, approvals, capacity, and blockers
- `Delivery pulse`: chart and trend area
- `Workflow board`: switchable delivery, approvals, and capacity states
- `Active work`: structured task table with status and priority chips
- `Right rail`: approvals queue, client health, and recommended actions
- `Automations`: product-support panels for handoff and follow-up workflows

## Design Direction

This project was intentionally designed to feel different from a landing page:

- Darker, more focused app chrome
- Dense but readable layout
- Strong hierarchy for operational information
- Product-style surfaces and status cues
- Shared brand DNA with KaziFlow, but adapted for an internal dashboard context

## Accessibility and UX

The interface includes:

- Skip link support
- Keyboard-friendly sidebar behavior
- Clear visual hierarchy and contrast
- Responsive dashboard layout across desktop and mobile
- Simple tab and range interactions with readable states

## Running Locally

Open `index.html` directly in your browser, or use any simple static server:

```bash
npx serve .
```

## Deployment

This project can be deployed easily on:

- GitHub Pages
- Netlify
- Vercel
- Any static hosting platform

## Why This Project Matters

KaziFlow Dashboard is meant to demonstrate that the same designer/developer who can build a polished SaaS website can also design the actual product interface behind it.

That makes it a stronger portfolio piece for frontend, UI, and product design work.


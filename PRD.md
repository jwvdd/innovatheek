# Product Requirements Document — Innovatheek

## Overview

**Product Name:** Innovatheek
**Type:** Innovation Library Platform
**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS
**Status:** Pre-development
**Last Updated:** 2026-03-11

---

## 1. Problem Statement

Corporate innovation teams struggle to efficiently find, evaluate, and reuse proven innovation assets — methodologies, case studies, tools, frameworks, and emerging technologies. Knowledge is scattered across intranets, PDFs, bookmarks, and individual team members' heads. There is no single, searchable, structured library designed for innovation professionals.

**Innovatheek** solves this by being the definitive searchable library of innovation — a curated, structured knowledge base that lets corporate innovation teams quickly find what they need and act on it.

---

## 2. Target Users

**Primary:** Corporate innovation teams — R&D departments, innovation labs, digital transformation units, and strategy teams at mid-to-large enterprises.

**User Personas:**

| Persona | Role | Core Need |
|---|---|---|
| The Innovation Manager | Leads the team, sets direction | Quick access to proven frameworks and industry case studies |
| The Innovation Analyst | Does the research and synthesis | Deep search, filtering by industry/topic, export capabilities |
| The Workshop Facilitator | Runs ideation sessions | Ready-to-use methodologies and templates |
| The C-Suite Sponsor | Reviews and approves | High-level summaries, trend overviews |

---

## 3. Core Value Proposition

> "Find the right innovation asset in seconds, not days."

Innovatheek is a searchable, filterable library of curated innovation content — methodologies, case studies, tools, trends, and frameworks — built specifically for corporate innovation professionals.

---

## 4. Goals & Success Metrics

### Product Goals
- Reduce time-to-insight for innovation teams when researching a topic
- Become the go-to internal/external reference for innovation knowledge
- Enable teams to discover relevant assets they didn't know existed

### Success Metrics (MVP)
| Metric | Target (3 months post-launch) |
|---|---|
| Time to find a relevant asset | < 2 minutes |
| Search success rate | > 75% of searches return a useful result |
| Weekly active users | 50+ per organization |
| Assets in library | 200+ at launch |
| Return visit rate | > 40% weekly |

---

## 5. Features — MVP Scope

### 5.1 Search & Discovery (Core)
- **Full-text search** across all assets (title, description, tags, content)
- **Advanced filters:**
  - Category (Methodology, Case Study, Tool, Framework, Trend, Template)
  - Industry (Tech, Healthcare, Finance, Retail, Manufacturing, etc.)
  - Innovation stage (Ideation, Validation, Scaling, Transformation)
  - Format (Article, PDF, Video, Template, Tool)
  - Date added / recency
- **Sort options:** Relevance, Most Viewed, Newest, Highest Rated
- **Search suggestions** and autocomplete
- **Empty state** with suggested popular assets

### 5.2 Asset Cards & Detail Pages
- Card view: thumbnail, title, category badge, short description, tags, rating
- Detail page: full description, source, author/origin, related assets, download/link CTA
- **Save to collection** (bookmark for later)
- **Share asset** (copy link)
- **Rating** (1–5 stars, per user)

### 5.3 Browse & Explore
- **Homepage** with featured assets, trending this week, recently added
- **Category landing pages** (e.g., /methodologies, /case-studies)
- **Tag-based browsing** (click a tag to see all related assets)

### 5.4 Collections (Personal Library)
- Users can save assets into personal or team collections
- Name and describe collections
- Share a collection with a link

### 5.5 Authentication
- Email/password sign-in
- SSO via corporate identity provider (post-MVP)
- Role-based access: Admin (manage content) vs. User (browse/search)

### 5.6 Admin: Content Management
- Admin dashboard to add, edit, and remove assets
- Batch import via CSV
- Asset moderation queue (if user submissions are enabled)

---

## 6. Features — Post-MVP Backlog

- **User submissions:** Allow team members to submit assets for review
- **AI-powered recommendations:** "Based on your searches, you might like..."
- **Trend reports:** Auto-generated reports on trending topics in the library
- **Integrations:** Slack notifications, MS Teams, Notion export
- **Analytics dashboard:** For admins — what's being searched, what's missing
- **Multi-language support** (NL/EN at minimum, given Dutch context of the name)
- **SSO / SAML** for enterprise authentication
- ~~**Workspace mode:** Isolated library per organization~~ **Moved to MVP — internal-only means workspace isolation is required from day 1**

---

## 7. Information Architecture

```
/ (Home)
  /search (Search results)
  /browse
    /browse/[category] (e.g., /browse/methodologies)
  /asset/[id] (Asset detail)
  /collections
    /collections/[id]
  /admin
    /admin/assets
    /admin/users
  /sign-in
  /sign-up
```

---

## 8. Design Principles

1. **Speed first** — search results must feel instant. Optimistic UI, fast queries.
2. **Information density without clutter** — show what matters, hide the rest.
3. **Professional, not corporate** — clean, modern design that feels like a tool built for smart people.
4. **Trust through curation** — every asset should feel vetted and high-quality.

---

## 9. Technical Requirements

| Area | Decision |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL (via Supabase or Neon) |
| ORM | Prisma |
| Auth | Clerk or NextAuth.js |
| Search | PostgreSQL full-text search (MVP), Algolia or Typesense (scale) |
| File storage | Supabase Storage or Cloudflare R2 |
| Deployment | Vercel |

---

## 10. MVP Milestones

| Milestone | Description |
|---|---|
| M1 — Foundation | Auth, DB schema, asset model, basic CRUD |
| M2 — Search | Full-text search, filters, sort, result cards |
| M3 — Browse | Homepage, category pages, tag browsing |
| M4 — Asset detail | Detail page, ratings, save/share |
| M5 — Collections | Personal collections, sharing |
| M6 — Admin | Content management dashboard, CSV import |
| M7 — Polish & Launch | Performance, SEO, empty states, error states |

---

## 11. Out of Scope (MVP)

- User-generated content / community features
- AI recommendations
- Mobile native app
- Multi-tenant workspace isolation
- Billing / subscription

---

## 12. Open Questions

- [x] Will the library be internal (per-org) or public (shared across orgs)? **DECIDED: Internal per-org. Each organization gets its own isolated library.**
- [x] Who owns content moderation — central team or each org's admin? **DECIDED: Central admin team curates and manages all content across the platform.**
- [x] What is the initial content seeding plan — manual curation or import from existing sources? **DECIDED: Both — CSV/bulk import from existing sources + manual entry via admin dashboard.**
- [x] Dutch-first or English-first for UI language? **DECIDED: Dutch-first. Primary UI language is Dutch, English as secondary.**
- [x] Is there an existing dataset/spreadsheet of assets to import at launch? **DECIDED: No existing dataset. Content will be manually curated from scratch by the central admin team at launch.**

---

*Document owner: Product Team | Review cycle: Before each milestone*

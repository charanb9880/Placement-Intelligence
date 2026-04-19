# PES Placement Intelligence PRD

## Original Problem Statement
Build a production-grade enterprise Progressive Web App for placement intelligence with a frame-by-frame scroll experience, one exact `public.company` schema sourced from Excel, sticky global navigation, company explorer, categories, compare mode, rule-based skill mapping, analytics dashboard, and PWA install/offline readiness.

## User Choices
- Excel file already uploaded
- Strict Supabase + PostgreSQL desired ultimately
- No login for now
- First priority: full frame-based UI and navigation
- Visual direction: minimal like Apple + Notion, but professional
- Phase 2 priority: analytics drill-downs, persistent filters, guided navigation, share links, and exports

## Architecture Decisions
- Frontend: React + Tailwind + Framer Motion with route-based sections and frame-style experiences
- Backend: FastAPI API layer with schema-aware Excel ingestion/runtime querying, ready for Supabase PostgreSQL connection once Transaction Pooler URI is provided
- Data strategy: active workbook source is the uploaded Excel `Companies` sheet (164 columns) with exact column preservation in API responses
- PWA baseline: manifest, service worker registration, offline fallback page, installable shell assets
- UI system: Swiss high-contrast light theme, Outfit + Manrope typography, dense enterprise cards, sticky header, test-id coverage
- State architecture: central filter context with URL query persistence plus localStorage backup for cross-route continuity
- Export architecture: client-side CSV generation for filtered company lists and comparison tables

## User Personas
- Students evaluating company fit and preparation strategy
- Faculty guiding placements using structured evidence
- Placement/admin teams reviewing category, hiring, and employer signals

## Core Requirements (Static)
- Preserve company schema exactly; no hardcoded company records
- Support scalable company browsing and detail rendering
- Provide comparison and rule-based skill mapping
- Provide analytics for company distribution and hiring/work patterns
- Deliver premium responsive PWA UX with full-height frame-based sections
- Keep filters, comparisons, and exports async-ready for later Supabase integration

## What's Been Implemented
### 2026-04-19 — Phase 1
- Parsed the uploaded workbook and mapped the `Companies` sheet with 164 exact columns
- Replaced starter backend with placement intelligence APIs: dataset status, import preview/upload, companies list/detail, analytics, compare, skill match
- Built premium multi-route frontend: Home, Explore Companies, Categories, Compare, Skill Mapping, Analytics, Company Detail
- Implemented 10-frame company detail experience with sticky side navigation and exact field rendering
- Added rule-based skill mapping flow using company tech/automation/relevance fields
- Added comparison tables with strengths/weaknesses/risks summaries
- Added analytics charts and KPI cards
- Added PWA manifest, service worker, offline fallback, and generated app icon assets
- Added explicit loading/error states across data-driven pages
- Completed self-testing plus testing-agent validation with fixes resolved

### 2026-04-19 — Phase 2 Product Intelligence Layer
- Added central filter state with URL query persistence and localStorage backup across Explore, Categories, and Analytics
- Upgraded analytics into interactive drill-down controls that update global filters and hand off directly into filtered explorer flows
- Connected Categories view to the same global filter state used by Explore and Analytics
- Implemented shareable comparison links using `/compare?c1={id1}&c2={id2}` with restore-on-refresh behavior
- Added faculty-ready CSV exports for filtered company lists and 2-company comparisons
- Enhanced company detail navigation with active-section highlighting, sticky jump navigation, and scroll progress tracking
- Improved visual intelligence on company cards with contextual imagery plus safer logo handling
- Replaced unstable chart sizing with measured chart containers for more reliable analytics rendering
- Self-tested Phase 2 flows: drill-down filtering, filtered explorer handoff, comparison share links, both CSV exports, and company-detail guided navigation

## Current Data/Integration State
- App is functioning against the uploaded Excel workbook as the active live source
- Supabase live connection is pending the user’s Transaction Pooler URI

## Prioritized Backlog
### P0
- Connect Supabase/PostgreSQL using the user-provided Transaction Pooler URI
- Create tracked migration/import flow to populate `public.company` in Supabase
- Switch API reads from workbook source to `public.company` queries once connected

### P1
- Add richer analytics drill-down combinations and multi-filter chart interactions
- Add faculty-facing export presets and scheduled reporting flows
- Improve company detail current-section banner synchronization edge cases in very fast scroll transitions

### P2
- Add saved comparison presets and shareable faculty review boards
- Add workbook management/history for repeated uploads
- Add advanced mobile gesture polish and presentation/export options beyond CSV

## Next Tasks
- Receive Supabase Transaction Pooler URI
- Wire DATABASE_URL and Alembic migration flow
- Import exact company schema into `public.company`
- Point APIs to Supabase-backed reads and validate end-to-end

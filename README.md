<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.svg">
  <img src="assets/hero-light.svg" width="100%" alt="Prakash Kantumutchu (KP), Faridabad, Delhi NCR, India. Technical Product Manager at RVM CAD, where I own, lead and architect its four platforms. Roles: technical lead, backend and data, frontend, DevOps and infrastructure, AI guardrails, architecture, and product management. Former Air India A320 aircraft maintenance engineer. My rule: I verify, then ship.">
</picture>

### I build production platforms, and the guardrails that let AI touch them safely.

**Roles I cover:** technical lead · architecture · full-stack (backend, frontend, data) · DevOps and infrastructure · AI guardrails · technical product management

By title I'm a Technical Product Manager at RVM CAD; in practice I own, lead and architect its four platforms, and the engineers on them work under me. On my own products I run the whole chain myself, from the domain and mail records to the server, CI/CD, backend and frontend. Before software I signed off Airbus A320 maintenance at Air India, and I still don't ship what I haven't verified.

<p align="center">
  <a href="https://thisiskp.in"><b>thisiskp.in</b></a> (case studies with sources)&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://www.linkedin.com/in/prakash-kantumutchu">LinkedIn</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="mailto:k.prakashofficial@gmail.com">Email</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://strikehike.com">strikehike.com</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://paypal.me/kpdagrt22">Buy me a drink</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/numbers-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/numbers-light.svg">
  <img src="assets/numbers-light.svg" width="100%" alt="By the numbers, from git and the GitHub API. Measured 15 December 2026: 5,644 commits to main branches in the last 12 months across 37 repositories; 2,405 merged pull requests authored, across all repositories. Measured 15 November 2026: 5 deployed systems whose first commit is mine; 47% of my commits also change a test file.">
</picture>

<sub>Method and commands at the end of the page.</sub>

<!-- profile-intel:figures:start -->
**Live figures** <sub>(measured 15 Dec 2026)</sub><br>
**5,644** commits in 12 months · **2,405** merged pull requests · **10,234** GitHub contributions in the last year · **5** deployed systems whose first commit is mine
<!-- profile-intel:figures:end -->

- **Four platforms at RVM CAD, owned, led and architected by me:** BadaBhai (live alpha), the RVM CAD Job Portal (live), the RVM CAD Scheduler (live, internal) and Team RVM (backend live, pilot next).
- **Guardrails before AI touches data.** Read-only MCP connectors with bound identities and logged calls, an encrypted AI trace store, and model routing that falls back and caps spend.
- **Solo, end to end, in public.** [strikehike.com](https://strikehike.com): domain, server, containers, TLS, pipeline and code, shipped from a [public repository](https://github.com/kpdagrt22/strikehike-monorepo) on every push to `main`, tests first.

## From the domain to the product

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/chain-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/chain-light.svg">
  <img src="assets/chain-light.svg" width="100%" alt="From the domain to the product: one verified example per layer, and where it runs. Domain and DNS: two domains I registered and run, with DNS, automatic TLS and HTTP/3 (own domains). Email: a DKIM and DMARC sending domain, and a mail API with SMTP fallback (own site, Job Portal). SMS and DLT: OTP on India’s DLT route (the registry for commercial SMS senders and templates), approved templates only, no free text (Scheduler, BadaBhai). Payments: signed webhooks, idempotent capture and GST invoicing (Job Portal). Servers: AWS Lightsail, Docker Compose, Caddy, Nginx, PM2 and certbot (own sites, RVM CAD). CI/CD: tests gate every deploy, and health checks confirm the release (strikehike.com, Team RVM). Data: idempotent Postgres migrations, row-level security and audit logs (Scheduler, Team RVM). Backend: NestJS, Express, Fastify and FastAPI services in production (across systems). Frontend: React apps on Vite and Next.js apps, and an offline-first PWA for site supervisors (across systems). AI layer: read-only MCP connectors with a bound identity and every call logged (Job Portal, Scheduler). Product: CEO, HR and operations requirements turned into enforced rules (RVM CAD).">
</picture>

<details>
<summary><b>Read the chain as text, with the evidence for each layer</b></summary>
<br>

| Layer | What I did | Where |
| --- | --- | --- |
| Domain and DNS | Registered and run thisiskp.in and strikehike.com: DNS, automatic TLS through Caddy and HTTP/3, plus HSTS (preload-ready) and a Content-Security-Policy on thisiskp.in. | own sites |
| Email | A DKIM-signed sending domain with DMARC for thisiskp.in. On the Job Portal I traced missing interview and OTP mails to a single shared SMTP relay and moved transactional mail to an HTTP API, keeping SMTP as the fallback. | own site, Job Portal |
| SMS and DLT | In India, commercial SMS senders and message templates must be registered on the DLT registry. I wrote the Scheduler's OTP module for that route: registered sender, approved templates only, no free-text path. I made BadaBhai's OTP real-only, so the API refuses to start without real SMS and mail credentials. | Scheduler, BadaBhai |
| Payments | Razorpay webhook signature checks, idempotent capture and GST tax invoices. When the CI cron that reconciled payments drifted by hours, I moved reconciliation into the app with a lock and kept CI as an hourly backup. | Job Portal |
| Servers | AWS Lightsail with Docker Compose and Caddy; Nginx, PM2 and certbot on the institute's server; Render for a client system. | own sites, RVM CAD, client |
| CI/CD | Tests gate every deploy. On strikehike.com the backend tests and the frontend lint and build run first, and health, TLS and API probes check the new stack after cut-over; a failed probe fails the deploy. Team RVM deploys on merge only after its tests and Nginx checks pass, then waits until its health check reports the new commit. Most of BadaBhai's CI changes are mine, including its static-analysis and dependency-audit gates. | strikehike.com, Team RVM, BadaBhai |
| Data | Postgres on Supabase, with Drizzle on BadaBhai: idempotent migrations (113 of the 125 migration commits on the Scheduler backend, and every Team RVM migration, are mine), row-level security and append-only histories. | Scheduler, Team RVM, BadaBhai |
| Backend | NestJS (BadaBhai), Express (Scheduler, Team RVM), Next.js route handlers (Job Portal), FastAPI (BadaBhai's AI service, StrikeHike) and Fastify (client system). Team RVM's API is contract-first: one OpenAPI file that its tests check every reply against. | across systems |
| Frontend | React on Vite (Scheduler, client system) and Next.js (Job Portal, BadaBhai, StrikeHike); 404 of the 647 commits on the Scheduler frontend; an offline-first PWA for site supervisors on the client system. | across systems |
| AI layer | Read-only MCP connectors for two production portals: OAuth 2.1 with PKCE, a bound bot identity re-checked on every call, bounded queries, an audit log and no raw SQL. Encrypted AI traces, and Gemini with Claude as fallback behind spend caps. | Job Portal, Scheduler, BadaBhai |
| Product | Requirements from the CEO, HR and operations, written into decision records and enforced in code. Official title: Technical Product Manager. | RVM CAD |

No commit records this part, so take it as my own account: at RVM CAD I also bought the SMS API plan, registered our sender IDs and message templates on India's DLT platform, and set up the company's mailboxes on its own domains. The commits do record me wiring those SMS and mail providers into production.

</details>

## Flagship work

### StrikeHike · live, built and run solo

**[strikehike.com](https://strikehike.com)**&nbsp;·&nbsp;[source on GitHub](https://github.com/kpdagrt22/strikehike-monorepo)

A research site that sets the US macro record beside the planetary sky, date by date: recession windows since 1854, a macro and volatility index, market series, and past events and upcoming dates with similar planetary geometry.

I built and run every layer: domain and DNS, an AWS Lightsail server, Docker Compose behind Caddy, a FastAPI backend and a Next.js 16 frontend. Every push to `main` is tested before the new stack goes up, then probed for health, TLS and a real API response; a failed probe fails the deploy.

<details>
<summary>Stack and history</summary>
<br>

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4, three.js through React Three Fiber.
- **Backend:** FastAPI with Swiss Ephemeris (pyswisseph), pandas and PyArrow, and scikit-learn; a SQLite store of 159 dated historical events and a Parquet artifact of macro and market series (FRED, plus daily S&P 500 and Nifty 50 history), built by an ingestion job and committed with the code.
- **Delivery:** Docker Compose (backend, frontend, Caddy) with health checks and log rotation; GitHub Actions deploys over SSH once the tests pass, then probes health, TLS and the API.
- **Since November 2026:**
  - A weekly roundup that a scheduled job drafts and I approve before it publishes, with an append-only ledger of what went out ([#48](https://github.com/kpdagrt22/strikehike-monorepo/pull/48), [#42](https://github.com/kpdagrt22/strikehike-monorepo/pull/42)).
  - A weekly email digest with double opt-in ([#41](https://github.com/kpdagrt22/strikehike-monorepo/pull/41)).
  - A Content-Security-Policy enforced in production since 24 Nov 2026 ([#64](https://github.com/kpdagrt22/strikehike-monorepo/pull/64)).
  - A restore drill ([#56](https://github.com/kpdagrt22/strikehike-monorepo/pull/56)).
  - When the backend fails, a page serves its last good copy, or a 503 with Retry-After if there isn't one, instead of a 404 ([#61](https://github.com/kpdagrt22/strikehike-monorepo/pull/61)).
- **History:** the first version, an options-analytics build, ran on Azure App Service in April and May 2026 and then on Docker Compose on AWS Lightsail. The current engine replaced it on 25 Oct 2026. An earlier research build reported a 97.67% "crash accuracy"; a model that always answers "no crash" scores the same, so I'm withdrawing the number.

</details>

### RVM CAD systems

<sub>Company-owned code; described as on <a href="https://thisiskp.in/projects">thisiskp.in/projects</a>. Figures from git, the GitHub API and CI logs, 15 Nov 2026.</sub>

**BadaBhai**&nbsp;·&nbsp;live alpha&nbsp;·&nbsp;owner, lead and architect, team of three&nbsp;·&nbsp;869 of 1,812 merged PRs<br>
An AI placement platform for skilled-trade workers in India: a Hinglish (Hindi and English) chat turns a worker with no résumé into a profile and a one-page trade résumé, then connects them to employer postings.

<details>
<summary>What I built on BadaBhai, and what the team built</summary>
<br>

- I made the platform's first commit; 1,217 of the 2,381 commits on its main branch are mine.
- Organisation tenancy across 15 business tables with no new column, no backfill and no API change: one resolver, a branded tenant key and an off → shadow → on switch.
- An encrypted trace store for six AI call sites. The database rejects anything that isn't AES-256-GCM ciphertext, erasing a worker removes their traces by construction, and decrypting is a separate, audited act.
- A deterministic one-page résumé engine: 56 of 56 fixture sheets fit one A4 page, 32 tests guard against invented facts, and a font contract fails the PDF rather than ship it with the wrong fonts.
- A handle-based relay that keeps workers' phone numbers off the employer path, with consent re-checked at the moment of use.
- Model routing with Gemini first and Claude as fallback, behind spend caps and a kill switch; Matching V1 and feed pagination, built behind flags.
- Continuous deployment to AWS Lightsail with health gates and immutable image tags: 934 commits deployed to production since 18 Aug 2026 (997 deployment records, 42 of them failed).
- Most of the CI: 96 of the 153 workflow commits since 26 Jun 2026, including the static-analysis and dependency-audit gates. 647 of my 896 non-merge commits there in that period also change a test file.
- My teammates built the deterministic profiling interview, the free-chat assistant and its routing, the chat evaluation harness, most of the Flutter worker app and the skills taxonomy.
- Limits: live alpha. No revenue, retention or scale claims; several matching and feed capabilities are still behind flags.

</details>

**RVM CAD Job Portal**&nbsp;·&nbsp;live&nbsp;·&nbsp;owner, lead and architect&nbsp;·&nbsp;399 of 866 commits, the most of anyone<br>
An industrial hiring platform at [jobs.rvmcad.org](https://jobs.rvmcad.org) for candidates, verified employers and RVM's placement team, with a read-only MCP connector I built so an AI placement bot can read live numbers without a database credential.

<details>
<summary>What I built on the Job Portal, and what colleagues built</summary>
<br>

- One Next.js and Supabase codebase serves all three audiences.
- Custom JWT sessions for candidates, employers and admins, replacing Supabase Auth, plus role-based admin access with a write-gate.
- Payment reliability and GST invoicing on Razorpay: webhook signature checks, idempotent capture, invoices for buyers with several GSTINs, and an in-app reconciliation scheduler.
- Public company profiles, Google Jobs structured data and sitemaps, and candidate onboarding in four languages.
- Remote interviews on Google Meet. Both sides accept a consent notice before recording starts (my statement, 15 Nov 2026). Restricted spaces, auto-record and auto-transcript flags, attendee add/remove, and reschedule that reuses the same space.
- The recording lifecycle is a state machine (not started → live → ended → processing → available, or not recorded after 24 hours), delivered in one commit of 5,596 insertions across 70 files, with 616 of 616 tests passing at that commit. [Job Portal interviews on thisiskp.in](https://thisiskp.in/work/interviews-that-run-themselves)
- The MCP connector: 11 read-only tools, OAuth 2.1 with PKCE, hashed refresh tokens that rotate (reusing one revokes them all), an audience-bound bot identity re-checked on every call, a 7-day default and 400-day cap on queries, and no partial numbers. 141 tests; delivered 12 days before the requested date.
- Colleagues built the plan-based monetisation, the data bank and the lead dialer, and set up the deploy pipeline.

</details>

**RVM CAD Scheduler**&nbsp;·&nbsp;live, internal&nbsp;·&nbsp;owner, lead and architect since Apr 2026&nbsp;·&nbsp;API routes 116 → 692<br>
The operations platform of a four-branch CAD/CAM training institute, from admissions and fees to staff attendance, HR and inventory. A colleague started it in 2025 and built its first version; since I took ownership in April 2026 I have led, re-architected and expanded it. From my first commit (30 Apr) to 15 Nov 2026 it grew from 116 to 692 API routes, from 24 to 46 screens and from one baseline schema file to 222 database migrations, and its backend went from no automated tests to 3,640 passing in CI.

<details>
<summary>What changed on the Scheduler since April 2026, and what colleagues built</summary>
<br>

- **Architecture:** a service layer between the routes and the database (from 0 to 59 service modules), versioned migrations, role-based access tests, and a backend deploy that lints the migrations and runs the whole test suite before it ships. Before, the deploy was a single SSH step with no tests.
- **My share:** 1,096 of the 1,220 commits made on its two repositories since my first one, and 297 of the 310 pull requests merged since pull requests began on 10 Aug 2026.
- A five-table append-only audit trail (actor and role at the time, allow-listed before-and-after values, redaction) with eight read-only investigation tools bound to the CEO's account and no raw SQL.
- An operations and HR connector for the company's AI bots, built the same way: 92 read-only tools.
- Staff attendance with layered controls against proxy punching: mobile-only punches, GPS accuracy and a geofence, one bound phone per employee, a short-lived signed challenge, shift and late rules, and a midnight close.
- HRMS: employee records, org chart, compensation history, documents and hiring pipelines.
- The DLT-route SMS OTP module and the transactional email module.
- Deploys that test the Nginx config before reloading, back out the newly enabled site if that test fails, and issue certificates during the deploy.
- Tests in CI on 15 Nov 2026: 3,640 backend tests in 216 files and 371 frontend tests in 31 files, all passing. Before April there were no backend tests and one frontend test file.
- A colleague started the Scheduler in September 2025 and built its first version: batch scheduling and allotment, faculty substitutions, student intake and admissions, fees and receipts, tickets and the first CEO dashboard. Since April, colleagues have also built faculty leave and student holds, collection-rate reporting, and QR-verified completion certificates with invoice fixes.

</details>

**Team RVM**&nbsp;·&nbsp;backend live, pilot next&nbsp;·&nbsp;owner, lead and architect&nbsp;·&nbsp;31 green deploys since 16 Oct 2026<br>
RVM CAD's employee self-service Android app, with its backend live since 16 Oct 2026. I turned the brief into recorded product decisions and 21 architecture decision records, wrote the API contract, and built the backend, migrations and delivery pipeline. The Flutter app is built by our mobile developer against my contract.

<details>
<summary>How Team RVM is built</summary>
<br>

- Features: attendance with location, requests and approvals, an inbox, a staff wall, a helpdesk, documents, an ID card and My Team.
- I made the first commit, and 89 of its 147 commits are mine, including every commit to the API contract and the database migrations and 18 of the 19 workflow commits.
- A separate Node and Express service with its own process and subdomain. It shares the Scheduler's database and adds only its own tables; its writes to Scheduler data are limited to six sanctioned, audited cases, and attendance approvals go through HR's own override function. It verifies the Scheduler's sign-in token locally, so one sign-in works for both and the Scheduler's code doesn't change.
- Contract-first: one OpenAPI 3.1 file (version 0.16.0, 137 paths, 163 operations), linted in CI. 1,321 contract tests check every reply against it and exercise every documented status.
- 41 additive migrations that never touch a Scheduler table and are safe to run twice, with rollback scripts for 41 of them. Until a migration is applied, its endpoints answer a clear 503, so code can ship ahead of the database.
- 2,735 tests passing in CI on Node 20 and Node 24; CI also lints the contract and tests the Nginx config on two Nginx versions.
- A merge to `main` deploys automatically, behind an on/off switch, once the tests and Nginx checks pass, and the deploy waits until the health check reports the new commit: 31 production deploys since 16 Oct 2026, all green.
- Push notifications are built, and write to the log until the company's push-notification project is set up.
- Next, once RVM's Google Play organisation account is approved: a closed-testing pilot with one branch for two weeks. The app has not been rolled out to employees yet.

</details>

### Also built end to end

**Material control for a commercial-interiors contractor**&nbsp;·&nbsp;client-owned, deployed for internal use (Sep–Oct 2026)<br>
Material moves from request through two approvals, purchase order, receipt and issue to applied work; issue stops once issued and applied drift more than 10% apart. Append-only records and an offline-first PWA for site supervisors; 99 of its 100 commits are mine. Usage isn't measured yet.

**[thisiskp.in](https://thisiskp.in)**&nbsp;·&nbsp;my portfolio and case-study site<br>
Astro on AWS Lightsail behind Caddy, deployed by GitHub Actions with a live check after each release. Claims are tracked in a claims register, and the deploy's launch check fails while any page still carries an unconfirmed-fact marker.

Since November 2026 it also has [the Hangar](https://thisiskp.in/hangar), a three.js walk-through of my work set in an aircraft maintenance bay, with a cat that walks between the stations.
- A loading screen compiles and warms everything before the visitor enters.
- The room then runs at an even 60 fps on desktop, and 30 on low-memory phones.
- It draws nothing while the tab is hidden, the room is off screen or the visitor has been idle for a minute.
- Every deploy first runs the Hangar's size budgets and a software-GPU smoke test.

[How it's built](https://thisiskp.in/notes/how-the-hangar-is-built).

## Case studies

Each one separates what I built from what the team built, and says what its numbers don't prove.

- [**Doors, not keys**](https://thisiskp.in/work/ai-read-only-access): read-only AI access to live data on the Job Portal and the Scheduler, with no database credential.
- [**An AI trace store that treats its own data as dirty**](https://thisiskp.in/work/ai-trace-store): encrypted, erasable per worker, audited before decryption.
- [**The one-page contract**](https://thisiskp.in/work/one-page-resume-contract): résumés that fail closed instead of overflowing or inventing facts.
- [**Multi-tenancy without a migration**](https://thisiskp.in/work/tenancy-without-a-migration): fifteen tables re-scoped with no new column and no backfill.
- [**Four SaaS prototypes for local service businesses**](https://thisiskp.in/work/agent-built-saas-prototypes): each designed to degrade gracefully when an integration is missing.

## How I work

- **Write the decision down.** Context, options, the choice and what it costs, so the next engineer can disagree with something specific.
- **Prefer a constraint in the database to a rule in a code review.** If a table must never hold plain text, the table should refuse it.
- **Distrust a green check until you've seen it go red.**
- **Say what isn't measured.**
- **Use AI agents, and say so.** I build with AI coding agents under my direction; every change goes through my tests, CI gates and review.

Aviation taught me that an inspection only counts if it could have found the fault. None of the AI systems I build are safety-certified, and I don't claim they are.

## Stack

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg">
  <img src="assets/stack-light.svg" width="100%" alt="Stack used in production or public code; daily drivers marked. Languages: TypeScript (daily), JavaScript, Python (daily), SQL and PL/pgSQL. Frontend: Next.js (daily), React, Vite, Tailwind CSS, TanStack Query, Astro, three.js. Backend: Node.js, NestJS, Express and FastAPI (daily), Fastify, OpenAPI, Zod and Pydantic. Data: PostgreSQL, Supabase and Drizzle ORM (daily), row-level security, Redis, SQLite and Parquet. AI systems: MCP servers, OAuth 2.1 with PKCE, Gemini with Claude fallback, encrypted AI traces, scikit-learn, AI coding agents. Infra and DevOps: AWS Lightsail, Docker Compose and GitHub Actions (daily), Caddy, Nginx, PM2, GHCR and ECR, Render. Mail, SMS and payments: Resend, mail API with SMTP fallback, DKIM and DMARC, DLT-route SMS OTP, Razorpay. Quality gates: Vitest, pytest, Playwright, axe-core, gitleaks, semgrep, pnpm audit. Specialties (my roles, self-reported): AWS Glue, Azure Data Factory, Azure AI Foundry, Prometheus and Grafana.">
</picture>

<!-- profile-intel:stack:start -->
**In active use** <sub>(from projects with meaningful GitHub activity in the 90 days to 11 Dec 2026: languages by GitHub's byte count, frameworks only when a dependency manifest declares them and the code imports them)</sub><br>
Languages: JavaScript, PLpgSQL, Python, TypeScript<br>
Frameworks and libraries: Astro, Claude API, FastAPI, Next.js, pandas, Playwright, PyArrow, Pydantic, pytest, React, Supabase, Tailwind CSS, three.js, Vite, Vitest, Zod
<!-- profile-intel:stack:end -->

<details>
<summary>The stack as text, with where each piece runs</summary>
<br>

| Area | Technologies | Where I've used them |
| --- | --- | --- |
| Languages | TypeScript, JavaScript, Python, SQL (PL/pgSQL) | every system on this page |
| Frontend | Next.js, React, Vite, Tailwind CSS, TanStack Query, Astro, three.js | Job Portal, Scheduler, StrikeHike, thisiskp.in, client system |
| Backend | Node.js, NestJS, Express, Fastify, FastAPI, OpenAPI (contract-first), Zod, Pydantic | BadaBhai, Scheduler, Team RVM, StrikeHike, client system |
| Data | PostgreSQL, Supabase, Drizzle ORM, row-level security, Redis, SQLite, Parquet | BadaBhai, Scheduler, Team RVM, Job Portal, StrikeHike, client system |
| AI systems | MCP servers, OAuth 2.1 with PKCE, Gemini and Claude with fallback, encrypted AI traces, scikit-learn | Job Portal, Scheduler, BadaBhai, StrikeHike |
| Infra and DevOps | AWS Lightsail, Docker Compose, Caddy, Nginx, PM2, certbot, GitHub Actions, GHCR, Amazon ECR, Render; Azure App Service earlier | every deployed system |
| Mail, SMS, payments | Resend, transactional mail API with SMTP fallback, DKIM and DMARC, DLT-route SMS OTP, Razorpay | thisiskp.in, Job Portal, Scheduler, BadaBhai |
| Quality and security gates | Vitest, pytest, Playwright, axe-core, gitleaks, semgrep, pnpm audit | across systems and the public prototypes |
| Specialties (from my roles) | AWS Glue, Azure Data Factory, Azure AI Foundry, Prometheus, Grafana | my roles (self-reported) |

</details>

## Open code

- **[strikehike-monorepo](https://github.com/kpdagrt22/strikehike-monorepo):** the engine behind strikehike.com · live
- **[servicequote-ai](https://github.com/kpdagrt22/servicequote-ai):** contractor job notes into line-item estimates · 153 tests passing
- **[leadparrot](https://github.com/kpdagrt22/leadparrot):** finds buyer-intent posts and drafts replies for review · 139 tests passing
- **[reviewloop-ai](https://github.com/kpdagrt22/reviewloop-ai):** completed jobs into review requests · 114 tests passing
- **[servicelead-ai](https://github.com/kpdagrt22/servicelead-ai):** missed-call text-back and AI lead intake · 74 tests passing

The four prototypes are from June 2026: I specified, directed and reviewed them, and they have never been deployed.

### Upstream contributions

**4** merged · **14** in review · eight projects (Prometheus, Kubernetes, llama.cpp, Argo CD, Supabase, Deno, containerd, Traefik) <sub>(status checked 15 Dec 2026)</sub>

**Merged**
- [prometheus-community/helm-charts#7725](https://github.com/prometheus-community/helm-charts/pull/7725): kube-prometheus-stack renders the kube-dns `dnsmasqRelabelings` with `tpl`, like every other relabeling value (December 2026).
- [prometheus-community/helm-charts#7711](https://github.com/prometheus-community/helm-charts/pull/7711): kube-prometheus-stack uses the distroless Alertmanager image by default (December 2026).
- [ggml-org/llama.cpp#34095](https://github.com/ggml-org/llama.cpp/pull/34095): gguf-py can copy empty arrays (December 2026).
- [kubernetes/kubernetes#142729](https://github.com/kubernetes/kubernetes/pull/142729): cloud-provider docs on when `HasClusterID` is checked and what it gates (October 2026).

**In review** <sub>(opened 8–15 Dec 2026; listed until each is merged or closed)</sub>
- **Prometheus:**
  - [prometheus#20786](https://github.com/prometheus/prometheus/pull/20786): reject a zero `remote_timeout`.
  - [client_golang#2277](https://github.com/prometheus/client_golang/pull/2277): decode API errors sent with any status code.
  - [node_exporter#3946](https://github.com/prometheus/node_exporter/pull/3946): hwmon power-meter accuracy parsing and scaling.
  - [mysqld_exporter#1137](https://github.com/prometheus/mysqld_exporter/pull/1137): `/-/reload` returns 500 when the reload fails.
  - [statsd_exporter#781](https://github.com/prometheus/statsd_exporter/pull/781): the relay keeps relaying after a failed send.
  - [snmp_exporter#1747](https://github.com/prometheus/snmp_exporter/pull/1747): reject a non-hex `snmp_engineid` with 400.
- **Argo CD:** [argoproj/argo-cd#31606](https://github.com/argoproj/argo-cd/pull/31606): trim spaces around `exec.shells` and `resource.customLabels` entries.
- **Supabase:**
  - [supabase/supabase-js#3051](https://github.com/supabase/supabase-js/pull/3051): storage drops the client Content-Type for multipart uploads.
  - [supabase/supabase#54855](https://github.com/supabase/supabase/pull/54855): fix the `onAuthStateChange` destructuring in the custom-claims guide.
- **Kubernetes:** [kubernetes/website#60449](https://github.com/kubernetes/website/pull/60449): container GC settings are kubelet flags, not config fields.
- **llama.cpp:** [ggml-org/llama.cpp#34199](https://github.com/ggml-org/llama.cpp/pull/34199): mtmd writes the video buffer to ffmpeg in 16 MiB chunks (a single write of 4 GiB or more fails on Windows).
- **Deno:** [denoland/deno#37324](https://github.com/denoland/deno/pull/37324): Node-compatible zstd decompression decodes every frame, not only the first.
- **containerd:** [containerd/containerd#14778](https://github.com/containerd/containerd/pull/14778): `ctr pull --local` honours `--max-concurrent-downloads`.
- **Traefik:** [traefik/traefik#14545](https://github.com/traefik/traefik/pull/14545): the OpenTelemetry last-config-reload-success gauge uses the `s` unit.

<details>
<summary>Learning projects</summary>
<br>

Course-based practice, labelled as such in each repository: [TextSummarizer](https://github.com/kpdagrt22/TextSummarizer), [an Azure incremental-ingestion pipeline](https://github.com/kpdagrt22/azure-data-pipeline-incremental-ingestion), [an Apple Music data-engineering project](https://github.com/kpdagrt22/Apple-Music-End-to-End-Data-Engineering-Project-using-AZURE) and [a take-home assessment](https://github.com/kpdagrt22/homellc_data_engineer_assessment_skeleton).

</details>

<!-- profile-intel:recent:start -->
## Latest engineering work

<sub>Meaningful changes from my GitHub activity, refreshed weekly by an automated job that filters out noise (bots, merges, formatting, lockfiles, small docs edits, reverts). Public work links to its commit or pull request; private repositories are named without links or code.</sub>

- **prometheus-community/helm-charts**&nbsp;·&nbsp;[upstream](https://github.com/prometheus-community/helm-charts)&nbsp;·&nbsp;last change 11 Dec 2026<br>
  Merged pull requests to an upstream repository.<br>
  Recent: [\[kube-prometheus-stack\] Render kubeDns dnsmasqRelabelings with tpl](https://github.com/prometheus-community/helm-charts/pull/7725) · [\[kube-prometheus-stack\] Use the distroless Alertmanager image by default](https://github.com/prometheus-community/helm-charts/pull/7711)
- **[thisiskp.in](https://thisiskp.in)**&nbsp;·&nbsp;private repository&nbsp;·&nbsp;live&nbsp;·&nbsp;last change 10 Dec 2026<br>
  <sub>Astro, JavaScript, Python, three.js, TypeScript, Vitest, Zod</sub>
- **ggml-org/llama.cpp**&nbsp;·&nbsp;[upstream](https://github.com/ggml-org/llama.cpp)&nbsp;·&nbsp;last change 8 Dec 2026<br>
  Merged pull requests to an upstream repository.<br>
  Recent: [gguf-py : allow copying empty arrays](https://github.com/ggml-org/llama.cpp/pull/34095)
- **[StrikeHike](https://strikehike.com)**&nbsp;·&nbsp;[source](https://github.com/kpdagrt22/strikehike-monorepo)&nbsp;·&nbsp;live, built and run solo&nbsp;·&nbsp;last change 5 Dec 2026<br>
  Recent: [Roundup: approve 2026-W50 (owner standing approval)](https://github.com/kpdagrt22/strikehike-monorepo/pull/66) · [Roundup: approve 2026-W49 (owner pre-approved)](https://github.com/kpdagrt22/strikehike-monorepo/pull/65) · [Live checks follow CSP\_MODE (production now enforces the policy)](https://github.com/kpdagrt22/strikehike-monorepo/pull/64)<br>
  <sub>FastAPI, JavaScript, Next.js, pandas, Playwright, PyArrow, Pydantic, pytest, Python, React, Tailwind CSS, TypeScript</sub>
- **strikehike-growth-ops**&nbsp;·&nbsp;private repository&nbsp;·&nbsp;last change 7 Nov 2026<br>
  Python codebase, created Nov 2026.<br>
  <sub>Python</sub>
- **manifest\_extension**&nbsp;·&nbsp;private repository&nbsp;·&nbsp;last change 4 Nov 2026<br>
  AI Job Copilot: a Chrome extension (Manifest V3, React, TypeScript) that drafts a tailored cover letter and résumé PDF for a Greenhouse job application and fills the form for the user to review. FastAPI on AWS Lightsail, Supabase, Claude API. In development; not yet launched.<br>
  <sub>Claude API, FastAPI, PLpgSQL, Pydantic, pytest, Python, React, Supabase, Tailwind CSS, TypeScript</sub>
<!-- profile-intel:recent:end -->

<!-- profile-intel:updated:start -->
<sub>Latest engineering work and In active use last changed on 15 Dec 2026, generated by <a href="https://github.com/kpdagrt22/kpdagrt22/tree/main/tools/profile-intel">profile-intel</a> from GitHub activity.</sub>
<!-- profile-intel:updated:end -->

## Path

**Air India**&nbsp;·&nbsp;Aircraft Maintenance Engineer (DGCA Category A), Airbus A320 family&nbsp;·&nbsp;Feb 2019 – Jan 2024<br>
**Boven Technologies**&nbsp;·&nbsp;AIML Engineer: Python and LLM-backed services for client applications&nbsp;·&nbsp;Jan 2024 – Aug 2025<br>
**Futurense Technologies**&nbsp;·&nbsp;ML-Ops Trainer for working engineers and postgraduate cohorts&nbsp;·&nbsp;Aug 2025 – Apr 2026<br>
**RVM CAD** (RVM Beyond Private Limited)&nbsp;·&nbsp;Technical Product Manager; owner, lead and architect of its four platforms&nbsp;·&nbsp;Apr 2026 – present

M.Tech, Cryogenics and Vacuum Technology, NIT Rourkela (2015–17)&nbsp;·&nbsp;B.Tech, Mechanical Engineering, JNTU Kakinada (2010–14)

## Now

<sub>AS OF 28 OCT 2026</sub><br>
Taking Team RVM from a live backend to its first users. Next, once RVM's Google Play organisation account is approved: a closed-testing pilot with one branch for two weeks, before any wider rollout.

## Next

<sub>AS OF 14 NOV 2026</sub><br>
**Kubernetes certification**&nbsp;·&nbsp;in training&nbsp;·&nbsp;target: soon&nbsp;·&nbsp;[upstream docs PR #142729](https://github.com/kubernetes/kubernetes/pull/142729)<br>
**Terraform certification**&nbsp;·&nbsp;planned&nbsp;·&nbsp;target: soon<br>
**In-house GPU inference**&nbsp;·&nbsp;planned&nbsp;·&nbsp;target: soon

Planned and in progress; listed here as intentions, not experience.

## Credentials

<details>
<summary>Ten certifications, each with a public verification link</summary>
<br>

- [Microsoft Certified: Azure AI Engineer Associate](https://learn.microsoft.com/api/credentials/share/en-in/PRAKASHK-6405/76FFE98A20B109E7?sharingId) · Microsoft · Jun 2025, expired Jun 2026 (Microsoft has retired it)
- [Oracle Cloud Infrastructure 2025 Certified Generative AI Professional](https://catalog-education.oracle.com/ords/certview/sharebadge?id=1C5E1382A399A3088D16219C858EE90F8C897CDBBC6B9F7E7CE9EE2A93325EB0) · Oracle · Oct 2025, valid to Oct 2027
- [Oracle AI Database@AWS Certified Architect Professional](https://catalog-education.oracle.com/ords/certview/sharebadge?id=23AF2A68AAB40306A8572592A57A2AEC63815E55F7A179CE96F411DA4E7D7955) · Oracle · Oct 2025
- [AI Agent Developer Specialization](https://www.coursera.org/account/accomplishments/specialization/IC2XGE86F8BL) · Coursera and Vanderbilt University · May 2025
- [Microsoft AI & ML Engineering Professional Certificate](https://www.coursera.org/account/accomplishments/specialization/TJHMC7MXOPLO) · Coursera and Microsoft · May 2025
- [Docker Foundations Professional Certificate](https://www.linkedin.com/learning/certificates/7e08d4f903051847edb643847c6ebd79df4911de65fbaf7722c9206cd7e9ffcb) · LinkedIn Learning and Docker · May 2025
- [Data Science Professional Certificate by KNIME](https://www.linkedin.com/learning/certificates/95d4381c889fd54fd4e8fc8452bd347394538e33441b5a3df126cbd7519863de) · LinkedIn Learning and KNIME · May 2025
- [Atlassian Agile Project Management Professional Certificate](https://www.linkedin.com/learning/certificates/ad3304d20a0ff299403f29ea6c20bcef42cea90c956318bfa747792317147bd8) · LinkedIn Learning and Atlassian · May 2025
- [Anaconda Python for Data Science Professional Certificate](https://www.linkedin.com/learning/certificates/4af4ffd3fedea488aedcea5f0ff94613b57811dae9e3c7e419df3bdd3c201a90) · LinkedIn Learning and Anaconda · May 2025
- [Career Essentials in GitHub Professional Certificate](https://www.linkedin.com/learning/certificates/652db0df6a7fd3e9411718aca877361c239c154d34e6ca212029b4ee8b123964) · LinkedIn Learning and GitHub · May 2025

</details>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/small-print-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/small-print-light.svg">
  <img src="assets/small-print-light.svg" width="100%" alt="The best engineer money can buy. Runs on one cup of coffee. Not cheap. Mind it.">
</picture>

<details>
<summary>Read the small print</summary>
<br>

**Looking for the best engineer money can buy?** Nerdy, trustworthy, agile and adaptable. Pulls all-nighters on one cup of coffee. Treats deadlines as personal insults. Always learning, quietly competitive, leads from the front and thinks three moves ahead. **Then I'm the engineer you were looking for.** *Small print: good things come at a cost. Mind it.*

</details>

## Contact

[k.prakashofficial@gmail.com](mailto:k.prakashofficial@gmail.com)&nbsp;·&nbsp;[LinkedIn](https://www.linkedin.com/in/prakash-kantumutchu)&nbsp;·&nbsp;roles: [thisiskp.in/hire](https://thisiskp.in/hire)&nbsp;·&nbsp;consulting: [thisiskp.in/consulting](https://thisiskp.in/consulting)

Based in Faridabad, Delhi NCR, India. Open to remote, hybrid and on-site roles, in any location. If you're building something where AI has to touch real data, I'd like to hear about it.

<details>
<summary><sub>How the numbers on this page were measured</sub></summary>
<br>

Measured from git, the GitHub API and CI logs, read-only: commits, pull requests, contributions and upstream counts on 15 Dec 2026; the test share and first commits on 15 Nov 2026; per-project figures are dated where they appear. Only commits and pull requests made under my own identities count as mine, including the ones I made with AI coding agents; commits by colleagues, shared accounts and bots don't.

- **5,644 commits:** commits on the default branch of every repository I own or belong to, from 15 Dec 2025 to 15 Dec 2026, across 37 repositories: `gh api "repos/<owner>/<repo>/commits?sha=<default>&author=kpdagrt22&since=2025-12-15T00:00:00Z&per_page=1"`, reading the last page from the Link header, plus the commits from my unlinked e-mail addresses. Forks, automated `profile-intel` commits in `kpdagrt22` and personal snapshot copies of company repositories are excluded; merge commits count.
- **2,405 merged pull requests:** `gh api -X GET search/issues -f q="is:pr is:merged author:kpdagrt22"`, across all repositories; four of them are the merged upstream pull requests listed under Upstream contributions. Re-measured 15 Dec 2026.
- **10,234 contributions in the last year:** the number GitHub shows on the profile, from its contribution graph, which counts contributions to private repositories without showing them: `gh api graphql -f query='query { user(login: "kpdagrt22") { contributionsCollection { contributionCalendar { totalContributions } } } }'`. Measured 15 Dec 2026.
- **4 merged upstream pull requests, 14 in review:** pull requests I authored in repositories outside my own account and the organisations I work for. Merged: `gh api -X GET search/issues -f q="is:pr is:merged author:kpdagrt22 -user:kpdagrt22 -org:<each of those organisations>"`, all four listed under Upstream contributions. In review: the 14 I opened from 8 to 15 Dec 2026 that are still open; two older open pull requests from October 2026 are not listed. Status checked 15 Dec 2026.
- **5 deployed systems whose first commit is mine:** the first commit on the default branch of BadaBhai, Team RVM, a client system, strikehike-monorepo and thisiskp is mine, and all five are deployed.
- **47% of commits change a test:** 1,117 of my 2,397 non-merge commits across 20 product repositories touch a test file (BadaBhai counted from 26 Jun 2026).
- **The Scheduler before and after:** the committed tree at the parent of my first commit in each repository (30 Apr 2026) against `main` on 15 Nov 2026, read with `git ls-tree` and `git grep`. API routes are the `router.get/post/put/patch/delete` registrations, screens are the page modules routed in the frontend's `App.tsx`, migrations are the timestamped SQL files, and the current test totals come from the CI runs on `main` on 15 Nov 2026.
- **Per-project figures** (commit and pull-request shares, migration commits, deployment records, test counts and connector tool counts) come from the same sources, from each project's CI logs and from each connector's tool registry, and are dated where they appear.

“Next” items and specialties are my own statements of 14 Nov 2026; the specialties are from my roles, not public artefacts.

</details>

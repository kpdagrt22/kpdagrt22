<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.svg">
  <img src="assets/hero-light.svg" width="100%" alt="Prakash Kantumutchu (KP), Faridabad, Delhi NCR, India. Technical Product Manager at RVM CAD, where I own, lead and architect its four platforms. Also builds a public cloud, platform and Kubernetes security portfolio: zero-trust AWS in Terraform, Go security services for MCP, EKS GitOps, and Kubernetes supply-chain and runtime hardening. Roles: technical lead, backend and data, frontend, DevOps and infrastructure, cloud and Kubernetes security, AI guardrails, architecture, and product management. Former Air India A320 aircraft maintenance engineer. My rule: I verify, then ship.">
</picture>

### I build production platforms, and the guardrails that let AI touch them safely.

**Roles I cover:** technical lead · architecture · full-stack (backend, frontend, data) · DevOps and infrastructure · cloud and Kubernetes security · AI guardrails · technical product management

By title I'm a Technical Product Manager at RVM CAD; in practice I own, lead and architect its four platforms. On my own products I run the whole chain myself, from DNS and mail records to the server, CI/CD, backend and frontend. Before software I signed off Airbus A320 maintenance at Air India, and I still don't ship what I haven't verified.

<p align="center">
  <a href="https://thisiskp.in"><b>thisiskp.in</b></a> (case studies with sources)&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://www.linkedin.com/in/prakash-kantumutchu">LinkedIn</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="mailto:k.prakashofficial@gmail.com">Email</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://strikehike.com">strikehike.com</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://paypal.me/kpdagrt22">Buy me a drink</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/numbers-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/numbers-light.svg">
  <img src="assets/numbers-light.svg" width="100%" alt="By the numbers, from git and the GitHub API, measured 15–21 December 2026: 5,644 commits to main branches in the last 12 months across 37 repositories; 2,405 merged pull requests authored, across all repositories; 11,280 GitHub contributions in the last year; 5 deployed systems whose first commit is mine.">
</picture>

<sub>Method and commands at the end of the page.</sub>

<!-- profile-intel:figures:start -->
**Live figures**<br>
**5,644** commits in 12 months <sub>(15 Dec 2026)</sub> · **2,405** merged pull requests <sub>(15 Dec 2026)</sub> · **11,280** GitHub contributions in the last year <sub>(21 Dec 2026)</sub> · **5** deployed systems whose first commit is mine
<!-- profile-intel:figures:end -->

<p align="center">
  <a href="https://gitranks.com/profile/kpdagrt22">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://gitranks.com/badge/user/kpdagrt22/profile-card.svg?theme=dark">
      <img src="https://gitranks.com/badge/user/kpdagrt22/profile-card.svg" width="400" height="140" alt="Live GitRanks card for kpdagrt22: GitHub rank by stars, contributions, country (India) and top language">
    </picture>
  </a><br>
  <sub>Live ranking via <a href="https://gitranks.com/profile/kpdagrt22">GitRanks</a> · updates automatically</sub>
</p>

- **Four platforms at RVM CAD, owned, led and architected by me:** BadaBhai (live alpha), the Job Portal (live), the Scheduler (live, internal) and Team RVM ([live on Google Play](https://play.google.com/store/apps/details?id=com.rvm.rvmteam)).
- **Guardrails before AI touches data:** read-only MCP connectors with bound identities and logged calls, an encrypted AI trace store, and model routing that falls back and caps spend.
- **Solo, end to end, in public:** [strikehike.com](https://strikehike.com) ships from a [public repository](https://github.com/kpdagrt22/strikehike-monorepo) on every push to `main`, tests first.

- **Cloud, platform & Kubernetes security in public:** four linked repositories — zero-trust AWS in Terraform, a Go OAuth 2.1 gateway for MCP, an EKS GitOps blueprint, and Kubernetes supply-chain and runtime hardening. Architecture, verified proof and stack follow below.

## Cloud, Platform & Kubernetes Security Portfolio

**Platform & Security Engineer** focused on zero-trust AWS, Go security services, production-oriented EKS GitOps, and Kubernetes supply-chain and runtime hardening. Public case studies with sources: **[thisiskp.in](https://thisiskp.in)**.

| # | Project | Verified engineering proof |
| --- | --- | --- |
| 1 | **[aws-zero-trust-landing-zone-tf](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf)** | GitHub Actions OIDC plan/apply roles (no static keys) with a permissions boundary, a NAT-less two-AZ VPC with S3/STS/ECR endpoints, a rotating KMS CMK, and a multi-region CloudTrail / GuardDuty / AWS Config / Security Hub baseline. CI runs Gitleaks, `terraform fmt`/`validate`, TFLint and Checkov; one-command teardown fails if any resource remains in state. |
| 2 | **[mcp-oauth21-security-gateway](https://github.com/kpdagrt22/mcp-oauth21-security-gateway)** | Go OAuth 2.1 + PKCE `S256` + RFC 8707 audience binding, Ed25519 JWTs, rotating SHA-256 refresh-token families that revoke on reuse, deny-overrides-allow tool policy, and AES-256-GCM envelope-encrypted append-only audit in PostgreSQL 16. `go test -race` with real PostgreSQL 16 integration: 83.2%–100% statement coverage across the nine core app packages; distroless, non-root runtime. |
| 3 | **[eks-gitops-platform-blueprint](https://github.com/kpdagrt22/eks-gitops-platform-blueprint)** | Terraform EKS `1.36` foundation with KMS envelope encryption and Pod Identity, Argo CD App-of-Apps, Cilium `1.20.6` (kube-proxy replacement), Karpenter, External Secrets Operator, a hardened gateway Helm chart, and Prometheus/Loki/Alloy observability. CI lints and renders 10 charts; strict kubeconform reports 0 invalid across 353 resources, and Checkov passes Terraform 102/0 and rendered gateway 182/0. |
| 4 | **[k8s-runtime-supplychain-hardening](https://github.com/kpdagrt22/k8s-runtime-supplychain-hardening)** | Syft SPDX SBOM → Trivy CRITICAL gates → keyless Cosign + Rekor verification (threshold 1); Kyverno `v1.20.0` CEL admission; gVisor `runsc` sandboxing; Falco modern-eBPF runtime rules; kube-bench EKS and Trivy Operator `eks-cis-1.4` benchmarks. Offline red-team harness: 9/9 checks passed in CI. |

<sub>All four are public, CI-validated lab blueprints, not live production clusters; CI never runs `terraform apply`. Reproducible evidence is in each repository and its case study on thisiskp.in.</sub>

```text
[1] AWS zero-trust landing zone
    OIDC · KMS · NAT-less VPC · audit
              │
              ▼
[2] Go MCP security gateway
    PKCE S256 · RFC 8707 · encrypted audit
              │
              ▼
[3] EKS GitOps platform
    Cilium KPR · Karpenter · Argo CD
    External Secrets · observability
              │
              ▼
[4] Supply-chain & runtime hardening
    Syft · Trivy · Cosign + Rekor
    Kyverno · gVisor · Falco · kube-bench
```

**Core Tech Stack**

- **Cloud & IaC:** AWS (IAM OIDC, VPC, KMS, Security Hub, GuardDuty, CloudTrail, RDS, ECS, EKS), Terraform (tested 1.17.3), TFLint, Checkov
- **Backend & AppSec:** Go (1.27), OAuth 2.1 + PKCE, RFC 8707, Ed25519 JWT, AES-256-GCM envelope encryption, PostgreSQL 16, OpenAPI 3.1, OpenTelemetry, Prometheus
- **Kubernetes & GitOps:** Amazon EKS (1.36), Cilium (eBPF / KPR), Karpenter, Argo CD, Helm, External Secrets Operator, Grafana, Loki, Alloy
- **Supply-Chain & Runtime Security:** Syft (SPDX SBOM), Trivy, Cosign (keyless OIDC + Rekor), Kyverno (CEL), Falco (modern eBPF), gVisor (`runsc`), `kube-bench`

## From the domain to the product

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/chain-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/chain-light.svg">
  <img src="assets/chain-light.svg" width="100%" alt="From the domain to the product: one verified example per layer, and where it runs. Domain and DNS: two domains I registered and run, with DNS, automatic TLS and HTTP/3 (own domains). Email: a DKIM and DMARC sending domain, and a mail API with SMTP fallback (own site, Job Portal). SMS and DLT: OTP on India’s DLT route (the registry for commercial SMS senders and templates), approved templates only, no free text (Scheduler, BadaBhai). Payments: signed webhooks, idempotent capture and GST invoicing (Job Portal). Servers: AWS Lightsail, Docker Compose, Caddy, Nginx, PM2 and certbot (own sites, RVM CAD). CI/CD: tests gate every deploy, and health checks confirm the release (strikehike.com, Team RVM). Data: idempotent Postgres migrations, row-level security and audit logs (Scheduler, Team RVM). Backend: NestJS, Express, Fastify and FastAPI services in production (across systems). Frontend: React apps on Vite and Next.js apps, and an offline-first PWA for site supervisors (across systems). AI layer: read-only MCP connectors with a bound identity and every call logged (Job Portal, Scheduler). Product: CEO, HR and operations requirements turned into enforced rules (RVM CAD).">
</picture>

<details>
<summary><b>The chain as text, with the evidence for each layer</b></summary>
<br>

| Layer | What I did | Where |
| --- | --- | --- |
| Domain and DNS | Two domains I registered and run: DNS, automatic TLS through Caddy, HTTP/3, plus HSTS and a Content-Security-Policy on thisiskp.in. | own sites |
| Email | A DKIM-signed sending domain with DMARC. On the Job Portal I traced missing interview and OTP mails to one shared SMTP relay and moved transactional mail to an HTTP API, with SMTP as the fallback. | own site, Job Portal |
| SMS and DLT | OTP on India's DLT route (the registry for commercial SMS senders and templates): registered sender, approved templates only, no free text. BadaBhai's API refuses to start without real SMS and mail credentials. | Scheduler, BadaBhai |
| Payments | Razorpay webhook signature checks, idempotent capture, GST invoices, and reconciliation moved from a drifting CI cron into the app, behind a lock. | Job Portal |
| Servers | AWS Lightsail with Docker Compose and Caddy; Nginx, PM2 and certbot; Render for a client system. | own sites, RVM CAD, client |
| CI/CD | Tests gate every deploy, and health, TLS and API probes check the release; most of BadaBhai's CI, including its static-analysis and dependency-audit gates. | strikehike.com, Team RVM, BadaBhai |
| Data | Postgres on Supabase (Drizzle on BadaBhai): idempotent migrations (113 of the 125 migration commits on the Scheduler backend, and every Team RVM migration, are mine), row-level security, append-only histories. | Scheduler, Team RVM, BadaBhai |
| Backend | NestJS, Express, Next.js route handlers, FastAPI and Fastify; Team RVM's API is contract-first on one OpenAPI file. | across systems |
| Frontend | React on Vite and Next.js; 404 of the 647 commits on the Scheduler frontend; an offline-first PWA for site supervisors. | across systems |
| AI layer | Read-only MCP connectors: OAuth 2.1 with PKCE, a bound bot identity re-checked on every call, bounded queries, an audit log, no raw SQL. Encrypted AI traces; Gemini with Claude as fallback behind spend caps. | Job Portal, Scheduler, BadaBhai |
| Product | CEO, HR and operations requirements written into decision records and enforced in code. | RVM CAD |

No commit records this part, so take it as my own account: I also bought RVM CAD's SMS plan, registered its DLT sender IDs and templates, and set up the company's mailboxes. The commits do record me wiring those providers into production.

</details>

## Flagship work

### StrikeHike · live, built and run solo

**[strikehike.com](https://strikehike.com)**&nbsp;·&nbsp;[source on GitHub](https://github.com/kpdagrt22/strikehike-monorepo)<br>
A research site that sets the US macro record beside the planetary sky, date by date. I built and run every layer: DNS, an AWS Lightsail server, Docker Compose behind Caddy, FastAPI and Next.js 16. Every push to `main` is tested, deployed, then probed for health, TLS and a real API response; a failed probe fails the deploy.

<details>
<summary>Stack and history</summary>
<br>

- **Stack:** Next.js 16, React 19, Tailwind CSS 4 and React Three Fiber; FastAPI with Swiss Ephemeris, pandas, PyArrow and scikit-learn; a SQLite store of 159 dated events and a Parquet artifact of FRED, S&P 500 and Nifty 50 series.
- **Since November 2026:** a weekly roundup I approve before it publishes, with an append-only ledger ([#48](https://github.com/kpdagrt22/strikehike-monorepo/pull/48), [#42](https://github.com/kpdagrt22/strikehike-monorepo/pull/42)); a double-opt-in email digest ([#41](https://github.com/kpdagrt22/strikehike-monorepo/pull/41)); a Content-Security-Policy enforced since 24 Nov 2026 ([#64](https://github.com/kpdagrt22/strikehike-monorepo/pull/64)); a restore drill ([#56](https://github.com/kpdagrt22/strikehike-monorepo/pull/56)); and last-good pages, or a 503 with Retry-After, instead of a 404 when the backend fails ([#61](https://github.com/kpdagrt22/strikehike-monorepo/pull/61)).
- **History:** an options-analytics first version ran on Azure App Service in April and May 2026, then on Lightsail; the current engine replaced it on 25 Oct 2026. An earlier research build reported a 97.67% "crash accuracy"; a model that always answers "no crash" scores the same, so I've withdrawn the number.

</details>

### RVM CAD systems

<sub>Company-owned code, described as on <a href="https://thisiskp.in/projects">thisiskp.in/projects</a>. Figures from git, the GitHub API and CI logs, 15 Nov 2026.</sub>

| System | Status | Measured |
| --- | --- | --- |
| **BadaBhai**: AI placement for skilled-trade workers; a Hinglish chat turns a worker with no résumé into a profile and a one-page trade résumé | live alpha | first commit mine; 869 of 1,812 merged PRs |
| **[Job Portal](https://jobs.rvmcad.org)**: industrial hiring for candidates, verified employers and RVM's placement team | live | 399 of 866 commits, the most of anyone |
| **Scheduler**: operations for a four-branch CAD/CAM training institute, from admissions and fees to attendance, HR and inventory | live, internal | API routes 116 → 692 and backend tests 0 → 3,640 since Apr 2026 |
| **Team RVM**: RVM CAD's employee self-service Android app, [live on Google Play](https://play.google.com/store/apps/details?id=com.rvm.rvmteam) | live on Google Play | 31 green deploys since 16 Oct 2026 |

On all four I am owner, lead and architect (BadaBhai with a team of three; the Scheduler since April 2026).

<details>
<summary>What I built on each, and what colleagues built</summary>
<br>

**BadaBhai**
- 1,217 of the 2,381 commits on its main branch are mine.
- Organisation tenancy across 15 tables with no new column, no backfill and no API change.
- An encrypted trace store for six AI call sites: the database rejects anything that isn't AES-256-GCM ciphertext, and erasing a worker removes their traces by construction.
- A deterministic one-page résumé engine (56 of 56 fixture sheets fit one A4 page; 32 tests guard against invented facts), a relay that keeps workers' phone numbers off the employer path, and Gemini-first routing with Claude as fallback behind spend caps.
- Continuous deployment with health gates (934 commits deployed since 18 Aug 2026) and most of the CI.
- Teammates built the profiling interview, the free-chat assistant, the chat evaluation harness, most of the Flutter worker app and the skills taxonomy. Live alpha: no revenue, retention or scale claims.

**Job Portal**
- Custom JWT sessions for candidates, employers and admins; Razorpay reliability and GST invoicing; Google Jobs structured data; onboarding in four languages.
- Recorded interviews on Google Meet, with a consent notice both sides accept first (my statement, 15 Nov 2026), and a recording state machine with 616 of 616 tests passing at that commit. [Case study](https://thisiskp.in/work/interviews-that-run-themselves)
- The read-only MCP connector: 11 tools, OAuth 2.1 with PKCE, rotating hashed refresh tokens, a bot identity re-checked on every call; 141 tests.
- Colleagues built the plan-based monetisation, the data bank and the lead dialer, and set up the deploy pipeline.

**Scheduler**
- A colleague started it in September 2025 and built its first version. Since my first commit (30 Apr 2026): 1,096 of the 1,220 commits on its two repositories, and 297 of the 310 pull requests merged since 10 Aug 2026.
- Screens 24 → 46, one baseline schema file → 222 migrations, a service layer from 0 to 59 modules, and deploys that lint the migrations and run every test first.
- A five-table append-only audit trail with eight read-only investigation tools bound to the CEO's account, and a 92-tool read-only operations and HR connector for the company's AI bots.
- Attendance with layered controls against proxy punching (mobile only, GPS geofence, one bound phone, a signed challenge), HRMS, DLT-route SMS OTP and transactional mail.
- 3,640 backend and 371 frontend tests passing in CI on 15 Nov 2026.

**Team RVM**
- 21 architecture decision records; 89 of its 147 commits, including every commit to the API contract and the migrations.
- A separate Express service on the Scheduler's database that writes Scheduler data in only six audited cases; one sign-in works for both.
- Contract-first: OpenAPI 3.1 (137 paths, 163 operations), 1,321 contract tests, 2,735 tests on Node 20 and Node 24.
- 41 additive, re-runnable migrations with rollback scripts; a merge to `main` deploys and waits until the health check reports the new commit.
- Our mobile developer builds the Flutter app against my contract. The app is live on Google Play as [RVM Team](https://play.google.com/store/apps/details?id=com.rvm.rvmteam) under RVM Beyond Private Limited (listing updated 21 Dec 2026). Push notifications are built and write to the log until the company's push-notification project is set up.

</details>

### Also built end to end

- **Material control for a commercial-interiors contractor**&nbsp;·&nbsp;client-owned, internal (Sep–Oct 2026): request, two approvals, purchase order, receipt and issue, with issue stopped when issued and applied drift more than 10% apart; an offline-first PWA for site supervisors. 99 of its 100 commits are mine; usage isn't measured yet.
- **[thisiskp.in](https://thisiskp.in)**&nbsp;·&nbsp;my portfolio: Astro on Lightsail behind Caddy, with a claims register and a deploy that fails while any page carries an unconfirmed fact, plus [the Hangar](https://thisiskp.in/hangar), a three.js walk-through of my work in an aircraft maintenance bay ([how it's built](https://thisiskp.in/notes/how-the-hangar-is-built)).

<details>
<summary><b>Case studies</b>: five write-ups on thisiskp.in, each separating what I built from what the team built</summary>
<br>

- [**Doors, not keys**](https://thisiskp.in/work/ai-read-only-access): read-only AI access to live data, with no database credential.
- [**An AI trace store that treats its own data as dirty**](https://thisiskp.in/work/ai-trace-store): encrypted, erasable per worker, audited before decryption.
- [**The one-page contract**](https://thisiskp.in/work/one-page-resume-contract): résumés that fail closed instead of overflowing or inventing facts.
- [**Multi-tenancy without a migration**](https://thisiskp.in/work/tenancy-without-a-migration): fifteen tables re-scoped with no new column and no backfill.
- [**Four SaaS prototypes for local service businesses**](https://thisiskp.in/work/agent-built-saas-prototypes): each degrades gracefully when an integration is missing.

Each one also says what its numbers don't prove.

</details>

<details>
<summary><b>How I work</b>: four rules I hold myself to</summary>
<br>

- **Write the decision down,** so the next engineer can disagree with something specific.
- **Prefer a constraint in the database to a rule in a code review.**
- **Distrust a green check until you've seen it go red,** and say what isn't measured.
- **Use AI agents, and say so.** Every change goes through my tests, CI gates and review.

Aviation taught me that an inspection only counts if it could have found the fault. None of the AI systems I build are safety-certified, and I don't claim they are.

</details>

## Stack

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg">
  <img src="assets/stack-light.svg" width="100%" alt="Stack used in production or public code; daily drivers marked. Languages: TypeScript (daily), JavaScript, Python (daily), SQL and PL/pgSQL. Frontend: Next.js (daily), React, Vite, Tailwind CSS, TanStack Query, Astro, three.js. Backend: Node.js, NestJS, Express and FastAPI (daily), Fastify, OpenAPI, Zod and Pydantic. Data: PostgreSQL, Supabase and Drizzle ORM (daily), row-level security, Redis, SQLite and Parquet. AI systems: MCP servers, OAuth 2.1 with PKCE, Gemini with Claude fallback, encrypted AI traces, scikit-learn, AI coding agents. Infra and DevOps: AWS Lightsail, Docker Compose and GitHub Actions (daily), Caddy, Nginx, PM2, GHCR and ECR, Render. Mail, SMS and payments: Resend, mail API with SMTP fallback, DKIM and DMARC, DLT-route SMS OTP, Razorpay. Quality gates: Vitest, pytest, Playwright, axe-core, gitleaks, semgrep, pnpm audit. Platform and security (public repos): Go, Terraform, AWS, EKS, Cilium, Karpenter, Argo CD, Helm, External Secrets, Kyverno, Falco, Cosign, Trivy, Syft, gVisor, kube-bench and OpenTelemetry. Specialties (my roles, self-reported): AWS Glue, Azure Data Factory, Azure AI Foundry, Prometheus and Grafana.">
</picture>

<!-- profile-intel:stack:start -->
**In active use** <sub>(from projects with meaningful GitHub activity in the 90 days to 21 Dec 2026: languages by GitHub's byte count, frameworks only when a dependency manifest declares them and the code imports them)</sub><br>
Languages: Go, HCL, JavaScript, PLpgSQL, Python, TypeScript<br>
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
| Cloud & Kubernetes security (public repos) | Go, Terraform, AWS (OIDC, VPC, KMS, CloudTrail, GuardDuty, Config, Security Hub, EKS, ECS, RDS), OAuth 2.1 + PKCE, PostgreSQL 16, Cilium, Karpenter, Argo CD, Helm, External Secrets Operator, Kyverno, Falco, Cosign, Trivy, Syft, gVisor, kube-bench, OpenTelemetry, Prometheus, Grafana, Loki, Alloy | the four public flagship repositories |
| Specialties (from my roles) | AWS Glue, Azure Data Factory, Azure AI Foundry, Prometheus, Grafana | my roles (self-reported) |

</details>

## Open code

- **[strikehike-monorepo](https://github.com/kpdagrt22/strikehike-monorepo):** the engine behind strikehike.com · live
- **Four prototypes** I specified, directed and reviewed in June 2026, never deployed: [servicequote-ai](https://github.com/kpdagrt22/servicequote-ai) (153 tests passing), [leadparrot](https://github.com/kpdagrt22/leadparrot) (139), [reviewloop-ai](https://github.com/kpdagrt22/reviewloop-ai) (114) and [servicelead-ai](https://github.com/kpdagrt22/servicelead-ai) (74).
- **Learning projects**, labelled as such in each repository: [TextSummarizer](https://github.com/kpdagrt22/TextSummarizer), [an Azure incremental-ingestion pipeline](https://github.com/kpdagrt22/azure-data-pipeline-incremental-ingestion), [an Apple Music data-engineering project](https://github.com/kpdagrt22/Apple-Music-End-to-End-Data-Engineering-Project-using-AZURE) and [a take-home assessment](https://github.com/kpdagrt22/homellc_data_engineer_assessment_skeleton).

### Upstream contributions

**8** merged · **14** in review · ten projects (Prometheus, Kubernetes, llama.cpp, Argo CD, Supabase, Deno, containerd, Traefik, Grafana Loki, pandas) <sub>(status checked 22 Dec 2026)</sub>

**Merged**
- [supabase/supabase#54855](https://github.com/supabase/supabase/pull/54855): fix the `onAuthStateChange` destructuring in the custom-claims guide (December 2026).
- [ggml-org/llama.cpp#34199](https://github.com/ggml-org/llama.cpp/pull/34199): mtmd writes the video buffer to ffmpeg in 16 MiB chunks, so a single write of 4 GiB or more does not fail on Windows (December 2026).
- [traefik/traefik#14545](https://github.com/traefik/traefik/pull/14545): the OpenTelemetry last-config-reload-success gauge uses the `s` unit (December 2026).
- [prometheus/prometheus#20786](https://github.com/prometheus/prometheus/pull/20786): reject a zero `remote_timeout` in remote write and remote read, which `promtool check config` used to pass while every request failed (December 2026).
- [prometheus-community/helm-charts#7725](https://github.com/prometheus-community/helm-charts/pull/7725): kube-prometheus-stack renders the kube-dns `dnsmasqRelabelings` with `tpl`, like every other relabeling value (December 2026).
- [prometheus-community/helm-charts#7711](https://github.com/prometheus-community/helm-charts/pull/7711): kube-prometheus-stack uses the distroless Alertmanager image by default (December 2026).
- [ggml-org/llama.cpp#34095](https://github.com/ggml-org/llama.cpp/pull/34095): gguf-py can copy empty arrays (December 2026).
- [kubernetes/kubernetes#142729](https://github.com/kubernetes/kubernetes/pull/142729): cloud-provider docs on when `HasClusterID` is checked and what it gates (October 2026).

<details>
<summary><b>14 in review</b> <sub>(opened 8-21 Dec 2026; listed until each is merged or closed)</sub></summary>
<br>

- **Prometheus:**
  - [prometheus#20871](https://github.com/prometheus/prometheus/pull/20871): reject a zero Alertmanager `timeout`, the follow-up to #20786.
  - [client_golang#2277](https://github.com/prometheus/client_golang/pull/2277): decode API errors sent with any status code.
  - [node_exporter#3946](https://github.com/prometheus/node_exporter/pull/3946): hwmon power-meter accuracy parsing and scaling.
  - [mysqld_exporter#1137](https://github.com/prometheus/mysqld_exporter/pull/1137): `/-/reload` returns 500 when the reload fails.
  - [statsd_exporter#781](https://github.com/prometheus/statsd_exporter/pull/781): the relay keeps relaying after a failed send.
  - [snmp_exporter#1747](https://github.com/prometheus/snmp_exporter/pull/1747): reject a non-hex `snmp_engineid` with 400.
- **Argo CD:** [argoproj/argo-cd#31606](https://github.com/argoproj/argo-cd/pull/31606): trim spaces around `exec.shells` and `resource.customLabels` entries.
- **Supabase:**
  - [supabase/supabase-js#3051](https://github.com/supabase/supabase-js/pull/3051): storage drops the client Content-Type for multipart uploads.
  - [supabase#55672](https://github.com/supabase/supabase/pull/55672): remove the nonexistent `pool_size` key from the Supabase branching config example (opened 21 Dec 2026).
- **Kubernetes:** [kubernetes/website#60449](https://github.com/kubernetes/website/pull/60449): container GC settings are kubelet flags, not config fields.
- **Deno:** [denoland/deno#37324](https://github.com/denoland/deno/pull/37324): Node-compatible zstd decompression decodes every frame, not only the first.
- **containerd:** [containerd/containerd#14778](https://github.com/containerd/containerd/pull/14778): `ctr pull --local` honours `--max-concurrent-downloads`.
- **Grafana Loki:** [grafana/loki#27184](https://github.com/grafana/loki/pull/27184): LogQL accepts `offset` as a label name, as in `unwrap offset`.
- **pandas:** [pandas-dev/pandas#73089](https://github.com/pandas-dev/pandas/pull/73089): `json_normalize` no longer raises `TypeError` on a null partway along `record_path`.

</details>

<!-- profile-intel:recent:start -->
## Latest engineering work

<sub>Refreshed weekly from my GitHub activity by an automated job that filters out noise (bots, merges, formatting, lockfiles, small docs edits, reverts). Private repositories are named, never linked.</sub>

- **aws-zero-trust-landing-zone-tf**&nbsp;·&nbsp;[source](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf)&nbsp;·&nbsp;last change 21 Dec 2026<br>
  Modular Zero-Trust AWS Security Landing Zone in Terraform: GitHub Actions OIDC, KMS CMKs, VPC Endpoints, CloudTrail/GuardDuty/Security Hub, and ephemeral cost guardrails.<br>
  Recent: [fix(iam-oidc): support immutable GitHub OIDC subject IDs](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf/pull/5) · [feat(security): add security baseline and portfolio documentation](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf/pull/4) · [feat(foundation): add budgets, KMS, VPC, and live stacks](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf/pull/3)<br>
  <sub>HCL</sub>
- **mcp-oauth21-security-gateway**&nbsp;·&nbsp;[source](https://github.com/kpdagrt22/mcp-oauth21-security-gateway)&nbsp;·&nbsp;last change 21 Dec 2026<br>
  Production-grade Go OAuth 2.1 + PKCE Security Gateway for Model Context Protocol (MCP) servers with bound agent identities, tool-level policy, and OpenTelemetry.<br>
  Recent: [feat: OAuth 2.1 policy guardrails, encrypted audit, and MCP proxy](https://github.com/kpdagrt22/mcp-oauth21-security-gateway/pull/2) · [feat: contract-first OAuth 2.1 MCP gateway scaffold](https://github.com/kpdagrt22/mcp-oauth21-security-gateway/pull/1)<br>
  <sub>Go</sub>
- **ggml-org/llama.cpp**&nbsp;·&nbsp;[upstream](https://github.com/ggml-org/llama.cpp)&nbsp;·&nbsp;last change 19 Dec 2026<br>
  Merged pull requests to an upstream repository.<br>
  Recent: [mtmd : write the video buffer to ffmpeg in chunks](https://github.com/ggml-org/llama.cpp/pull/34199) · [gguf-py : allow copying empty arrays](https://github.com/ggml-org/llama.cpp/pull/34095)
- **prometheus/prometheus**&nbsp;·&nbsp;[upstream](https://github.com/prometheus/prometheus)&nbsp;·&nbsp;last change 15 Dec 2026<br>
  Merged pull requests to an upstream repository.<br>
  Recent: [config: reject a zero remote\_timeout in remote write and remote read](https://github.com/prometheus/prometheus/pull/20786)
<!-- profile-intel:recent:end -->

<!-- profile-intel:updated:start -->
<sub>Latest engineering work and In active use last changed on 21 Dec 2026, generated by <a href="https://github.com/kpdagrt22/kpdagrt22/tree/main/tools/profile-intel">profile-intel</a> from GitHub activity.</sub>
<!-- profile-intel:updated:end -->

## Path

**Air India**&nbsp;·&nbsp;Aircraft Maintenance Engineer (DGCA Category A), Airbus A320 family&nbsp;·&nbsp;Feb 2019 – Jan 2024<br>
**Boven Technologies**&nbsp;·&nbsp;AIML Engineer: Python and LLM-backed services for client applications&nbsp;·&nbsp;Jan 2024 – Aug 2025<br>
**Futurense Technologies**&nbsp;·&nbsp;ML-Ops Trainer for working engineers and postgraduate cohorts&nbsp;·&nbsp;Aug 2025 – Apr 2026<br>
**RVM CAD** (RVM Beyond Private Limited)&nbsp;·&nbsp;Technical Product Manager; owner, lead and architect of its four platforms&nbsp;·&nbsp;Apr 2026 – present

M.Tech, Cryogenics and Vacuum Technology, NIT Rourkela (2015–17)&nbsp;·&nbsp;B.Tech, Mechanical Engineering, JNTU Kakinada (2010–14)

## Now and next

<sub>AS OF 22 DEC 2026</sub><br>
**Now:** Team RVM is live on Google Play as [RVM Team](https://play.google.com/store/apps/details?id=com.rvm.rvmteam) under RVM Beyond Private Limited (listing updated 21 Dec 2026).

<sub>AS OF 14 NOV 2026</sub><br>
**Next:** Kubernetes certification (in training; [upstream docs PR #142729](https://github.com/kubernetes/kubernetes/pull/142729)), a Terraform certification and in-house GPU inference (planned). Intentions, not experience.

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

From git, the GitHub API and CI logs, read-only: the headline numbers on 15 Dec 2026, contributions on 21 Dec 2026, and upstream counts on 22 Dec 2026; per-project figures are dated where they appear. Only commits and pull requests made under my own identities count as mine, including the ones I made with AI coding agents; commits by colleagues, shared accounts and bots don't.

- **5,644 commits:** default-branch commits in every repository I own or belong to, 15 Dec 2025 – 15 Dec 2026, across 37 repositories: `gh api "repos/<owner>/<repo>/commits?sha=<default>&author=kpdagrt22&since=2025-12-15T00:00:00Z&per_page=1"`, reading the last page from the Link header, plus commits from my unlinked e-mail addresses. Forks, automated `profile-intel` commits in `kpdagrt22` and personal snapshot copies of company repositories are excluded; merge commits count.
- **2,405 merged pull requests:** `gh api -X GET search/issues -f q="is:pr is:merged author:kpdagrt22"`, all repositories, including merged upstream ones.
- **11,280 contributions in the last year:** the number on my GitHub profile, which counts private-repository contributions without showing them; `contributionsCollection { contributionCalendar { totalContributions } }` in the GraphQL API, read 21 Dec 2026.
- **Upstream, 8 merged and 14 in review:** pull requests I authored outside my own account and the organisations I work for, status checked 22 Dec 2026. Merged: `gh api -X GET search/issues -f q="is:pr is:merged author:kpdagrt22 -user:kpdagrt22 -org:<each of those organisations>"` (22 Dec 2026) plus the four earlier entries listed above. In review: the 14 I opened from 8 to 21 Dec 2026 that were still open on 22 Dec 2026 (the latest, supabase/supabase#55672, opened 21 Dec); two older open pull requests from October 2026 are not listed.
- **5 deployed systems whose first commit is mine:** BadaBhai, Team RVM, a client system, strikehike-monorepo and thisiskp. The root commit of each (`git rev-list --max-parents=0`) is mine, and each has a successful production deployment and answered on its live address on 15 Dec 2026.
- **53% of commits change a test:** 2,119 of my 3,985 non-merge commits on the default branch across 20 product repositories touch a test file, all history (BadaBhai counted from 26 Jun 2026): `git log --no-merges --name-only`, with test paths such as `tests/`, `__tests__/`, `spec/`, `e2e/`, `*.test.*`, `*.spec.*`, `test_*.py` and `*_test.go`.
- **The Scheduler before and after:** the committed tree at the parent of my first commit in each repository (30 Apr 2026) against `main` on 15 Nov 2026, with `git ls-tree` and `git grep`: route registrations, routed page modules, timestamped SQL migrations; test totals from CI on `main` that day.
- **Per-project figures** (commit and pull-request shares, migration commits, deployment records, test counts, connector tool counts) come from the same sources and each connector's tool registry, dated where they appear.

“Next” items and specialties are my own statements of 14 Nov 2026; the specialties are from my roles, not public artefacts.

</details>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.svg">
  <img src="assets/hero-light.svg" width="100%" alt="Prakash Kantumutchu (KP), Faridabad, Delhi NCR, India. Lead Platform &amp; Security Engineer at RVM CAD, where I own, lead and architect its five platforms. Also builds a public cloud, platform and Kubernetes security portfolio: zero-trust AWS in Terraform, Go security services for MCP, EKS GitOps, and Kubernetes supply-chain and runtime hardening. Roles: technical lead, backend and data, frontend, DevOps and infrastructure, cloud and Kubernetes security, AI guardrails, architecture, and product management. Former Air India A320 aircraft maintenance engineer. My rule: I verify, then ship.">
</picture>

### I build production platforms, and the guardrails that let AI touch them safely.

Lead Platform & Security Engineer at RVM CAD, where I own, lead and architect five platforms, from server to product. Before software I signed off Airbus A320 maintenance at Air India, and I still don't ship what I haven't verified.

**[thisiskp.in](https://thisiskp.in)** (case studies)&nbsp;&nbsp;·&nbsp;&nbsp;[LinkedIn](https://www.linkedin.com/in/prakash-kantumutchu)&nbsp;&nbsp;·&nbsp;&nbsp;[Full portfolio](PORTFOLIO.md)

## Main project: MCP OAuth 2.1 Security Gateway

**[mcp-oauth21-security-gateway](https://github.com/kpdagrt22/mcp-oauth21-security-gateway)** decides which AI agent may call which tool, with which arguments, and keeps an encrypted audit trail. Written in Go. A tested lab project, not ready for production.

Latest release: [v0.5.0](https://github.com/kpdagrt22/mcp-oauth21-security-gateway/releases/tag/v0.5.0) (27 Dec 2026), with prebuilt binaries for Linux, macOS and Windows and a container image.

Try it with Docker, in one command:

```bash
git clone https://github.com/kpdagrt22/mcp-oauth21-security-gateway.git
cd mcp-oauth21-security-gateway
docker compose -f demo/compose.yaml up --build --exit-code-from demo
```

New contributors are welcome: see the [good first issues](https://github.com/kpdagrt22/mcp-oauth21-security-gateway/issues?q=is%3Aopen+label%3A%22good+first+issue%22).

## Merged upstream

- **Prometheus:** [reject a zero `remote_timeout`](https://github.com/prometheus/prometheus/pull/20786), which `promtool check config` used to pass while every request failed
- **llama.cpp:** [video writes of 4 GiB or more no longer fail on Windows](https://github.com/ggml-org/llama.cpp/pull/34199), [gguf-py can copy empty arrays](https://github.com/ggml-org/llama.cpp/pull/34095), and [printf-style fields in the Jinja `format` filter](https://github.com/ggml-org/llama.cpp/pull/36086)
- **Traefik:** [the right unit for an OpenTelemetry gauge](https://github.com/traefik/traefik/pull/14545)
- **Prometheus Helm charts:** [templated kube-dns relabelings](https://github.com/prometheus-community/helm-charts/pull/7725), [a distroless Alertmanager by default](https://github.com/prometheus-community/helm-charts/pull/7711), ServiceMonitor fixes for the [MongoDB](https://github.com/prometheus-community/helm-charts/pull/7780) and [Postgres](https://github.com/prometheus-community/helm-charts/pull/7784) exporters, [unique HTTPRoute names](https://github.com/prometheus-community/helm-charts/pull/7779), [pull secrets for the certgen jobs](https://github.com/prometheus-community/helm-charts/pull/7786), [StatefulSet and DaemonSet annotations](https://github.com/prometheus-community/helm-charts/pull/7789) [Windows-exporter PodMonitor settings that are kept](https://github.com/prometheus-community/helm-charts/pull/7797) and [the operator's `additionalPorts` and `scrapeTimeout` values, which no template used](https://github.com/prometheus-community/helm-charts/pull/7778)
- **Dex and zot:** [a clear answer when a login can no longer be refreshed](https://github.com/dexidp/dex/pull/5349), [a login form instead of a 500 after a mistyped Keystone password](https://github.com/dexidp/dex/pull/5354), and [LDAP over StartTLS with certificate checks on](https://github.com/project-zot/zot/pull/4904)
- **Home Assistant:** [the Whirlpool setup form keeps what you typed after an error](https://github.com/home-assistant/core/pull/200125)
- **SigNoz:** co-author of a merged fix in its MCP server. Documentation sections are no longer cut off at code comments ([1](https://github.com/SigNoz/signoz-mcp-server/pull/584))
- **pandas:** [`json_normalize` no longer fails on a null partway along `record_path`](https://github.com/pandas-dev/pandas/pull/73089)
- **Supabase C# client:** [filter columns named like a request option, such as `limit`, are quoted](https://github.com/supabase/supabase-csharp/pull/1234) so PostgREST no longer reads them as the option
- **Kubernetes and Supabase:** documentation fixes ([1](https://github.com/kubernetes/kubernetes/pull/142729), [2](https://github.com/supabase/supabase/pull/54855))

More are [in review](https://github.com/pulls?q=is%3Apr+is%3Aopen+author%3Akpdagrt22+is%3Apublic+-user%3Akpdagrt22).

## Also running

- **RVM CAD:** the [Job Portal](https://jobs.rvmcad.org) (live), [Team RVM](https://play.google.com/store/apps/details?id=com.rvm.rvmteam) and the [Student app](https://play.google.com/store/apps/details?id=com.rvm.rvmstudent) (both on Google Play), the Scheduler (internal) and BadaBhai (live alpha)
- **[strikehike.com](https://strikehike.com):** built and run solo, from DNS to frontend ([source](https://github.com/kpdagrt22/strikehike-monorepo))
- **Security blueprints:** [zero-trust AWS](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf), [EKS GitOps](https://github.com/kpdagrt22/eks-gitops-platform-blueprint) and [Kubernetes supply-chain hardening](https://github.com/kpdagrt22/k8s-runtime-supplychain-hardening)

<!-- profile-intel:figures:start -->
**Live figures** <sub>(measured 29 Dec 2026)</sub><br>
**7,129** commits in 12 months · **3,130** merged pull requests · **12,912** GitHub contributions in the last year · **5** deployed systems whose first commit is mine
<!-- profile-intel:figures:end -->

<details>
<summary><b>Stack and latest work</b>, refreshed weekly</summary>
<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg">
  <img src="assets/stack-light.svg" width="100%" alt="Stack used in production or public code; daily drivers marked. Languages: TypeScript (daily), JavaScript, Python (daily), SQL and PL/pgSQL. Frontend: Next.js (daily), React, Vite, Tailwind CSS, TanStack Query, Astro, three.js. Backend: Node.js, NestJS, Express and FastAPI (daily), Fastify, OpenAPI, Zod and Pydantic. Data: PostgreSQL, Supabase and Drizzle ORM (daily), row-level security, Redis, SQLite and Parquet. AI systems: MCP servers, OAuth 2.1 with PKCE, Gemini with Claude fallback, encrypted AI traces, scikit-learn, AI coding agents. Infra and DevOps: AWS Lightsail, Docker Compose and GitHub Actions (daily), Caddy, Nginx, PM2, GHCR and ECR, Render. Mail, SMS and payments: Resend, mail API with SMTP fallback, DKIM and DMARC, DLT-route SMS OTP, Razorpay. Quality gates: Vitest, pytest, Playwright, axe-core, gitleaks, semgrep, pnpm audit. Platform and security (public repos): Go, Terraform, AWS, EKS, Cilium, Karpenter, Argo CD, Helm, External Secrets, Kyverno, Falco, Cosign, Trivy, Syft, gVisor, kube-bench and OpenTelemetry. Specialties (my roles, self-reported): AWS Glue, Azure Data Factory, Azure AI Foundry, Prometheus and Grafana.">
</picture>

<!-- profile-intel:stack:start -->
**In active use** <sub>(from projects with meaningful GitHub activity in the 90 days to 28 Dec 2026: languages by GitHub's byte count, frameworks only when a dependency manifest declares them and the code imports them)</sub><br>
Languages: Go, Go Template, HCL, JavaScript, Python, TypeScript<br>
Frameworks and libraries: Astro, FastAPI, Next.js, pandas, Playwright, PyArrow, Pydantic, pytest, React, Tailwind CSS, three.js, Vitest, Zod
<!-- profile-intel:stack:end -->

<!-- profile-intel:recent:start -->
## Latest engineering work

<sub>Refreshed weekly from my GitHub activity by an automated job that filters out noise (bots, merges, formatting, lockfiles, small docs edits, reverts). Private repositories are named, never linked.</sub>

- **[eks-gitops-platform-blueprint](https://thisiskp.in/work/eks-gitops-platform-blueprint)**&nbsp;·&nbsp;[source](https://github.com/kpdagrt22/eks-gitops-platform-blueprint)&nbsp;·&nbsp;last change 28 Dec 2026<br>
  A Kubernetes platform that gives AI agents access to internal tools, and limits what a tricked agent can do. With an attack you can replay. Argo CD, Cilium, Kyverno, Falco, MCP.<br>
  Recent: [feat(eks): use Cilium ENI pod networking for VPC-routable pods](https://github.com/kpdagrt22/eks-gitops-platform-blueprint/pull/31) · [release: prepare v0.1.0](https://github.com/kpdagrt22/eks-gitops-platform-blueprint/pull/30) · [feat: use version 0.5.0 of the gateway](https://github.com/kpdagrt22/eks-gitops-platform-blueprint/pull/29)<br>
  <sub>HCL, Python</sub>
- **prometheus-community/helm-charts**&nbsp;·&nbsp;[upstream](https://github.com/prometheus-community/helm-charts)&nbsp;·&nbsp;last change 28 Dec 2026<br>
  Merged pull requests to an upstream repository.<br>
  Recent: [\[prometheus-windows-exporter\] Respect false for PodMonitor honorTimestamps and filterRunning](https://github.com/prometheus-community/helm-charts/pull/7797) · [\[prometheus\] Render annotations of the server StatefulSet and DaemonSet](https://github.com/prometheus-community/helm-charts/pull/7789) · [\[prometheus-operator-admission-webhook\] Use jobs.image.pullSecrets for the certgen jobs](https://github.com/prometheus-community/helm-charts/pull/7786)
- **[aws-zero-trust-landing-zone-tf](https://thisiskp.in/work/aws-zero-trust-landing-zone)**&nbsp;·&nbsp;[source](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf)&nbsp;·&nbsp;last change 27 Dec 2026<br>
  A safe start for one AWS account, in Terraform: GitHub Actions without stored keys, a check for roles that trust too much, and an audit archive that nobody can delete.<br>
  Recent: [v0.2.0](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf/releases/tag/v0.2.0) · [feat(modules): let others use the modules in their own Terraform](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf/pull/23) · [feat(bootstrap): lock the state with a file in S3 instead of DynamoDB](https://github.com/kpdagrt22/aws-zero-trust-landing-zone-tf/pull/22)<br>
  <sub>HCL, Python</sub>
- **[k8s-runtime-supplychain-hardening](https://thisiskp.in/work/k8s-runtime-supplychain-hardening)**&nbsp;·&nbsp;[source](https://github.com/kpdagrt22/k8s-runtime-supplychain-hardening)&nbsp;·&nbsp;last change 27 Dec 2026<br>
  See which workloads break your security rules before you block anything. Then block, sandbox and watch: Kyverno policies, gVisor, Falco rules, signed images.<br>
  Recent: [release: prepare v0.2.0](https://github.com/kpdagrt22/k8s-runtime-supplychain-hardening/pull/37) · [feat: use the image of the new build workflow](https://github.com/kpdagrt22/k8s-runtime-supplychain-hardening/pull/36) · [feat: a build workflow that any repository can use](https://github.com/kpdagrt22/k8s-runtime-supplychain-hardening/pull/35)<br>
  <sub>Go Template</sub>
<!-- profile-intel:recent:end -->

<!-- profile-intel:updated:start -->
<sub>Latest engineering work and In active use last changed on 28 Dec 2026, generated by <a href="https://github.com/kpdagrt22/kpdagrt22/tree/main/tools/profile-intel">profile-intel</a> from GitHub activity.</sub>
<!-- profile-intel:updated:end -->

</details>

## Path

Aircraft maintenance engineer at Air India (2019–24), AI/ML engineer at Boven Technologies (2024–25), ML-Ops trainer at Futurense (2025–26), and RVM CAD since April 2026. M.Tech from NIT Rourkela. [Certifications and details](PORTFOLIO.md#credentials).

Based in Faridabad, Delhi NCR, India. Open to remote, hybrid and on-site roles: [thisiskp.in/hire](https://thisiskp.in/hire). If you're building something where AI has to touch real data, I'd like to hear about it.

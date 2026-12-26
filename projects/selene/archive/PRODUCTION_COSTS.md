# Rafale — Production Cost Reference

> Prices verified live on **2026-11-26**. All amounts USD/month unless stated.  
> Re-verify before billing decisions — SaaS pricing changes without notice.

---

## Stack Overview

| Service | Role in Rafale | Pricing Model |
|---|---|---|
| Convex | Backend DB, functions, file storage, search | Per developer/month + usage |
| Clerk | Auth — sign-up, orgs, webhooks (Svix) | Per plan + per MRU overage |
| Vercel | Frontend SPA hosting (Vite build, CDN) | Per seat + usage credits |
| Railway | Workers: ingest, render, captions, Postiz | Per seat + usage credits |
| Cloudflare R2 | Media Bank uploads + Jitter templates CDN | Per GB stored + operations |
| DeepSeek API | LLM — brand extraction, angles, captions | Per million tokens |
| fal.ai | AI video clips + AI backgrounds | Per second / per megapixel |
| Stripe | Billing — subscriptions + credit packs | % of revenue (not up-front) |
| Sentry | Error tracking (frontend + workers) | Per plan |
| Axiom | Structured logs | Per plan + usage |
| Postiz | Social publishing scheduler (self-hosted) | Free (open source) |
| YouTube Data API v3 | Trend ingestion | Free quota (10k units/day) |
| Meta Ad Library API | Competitor ad ingest | Free |
| ScrapeCreators | Paid social data ingestion | One-time credit packs |
| Domain (.com) | e.g. `rafale.com` via Cloudflare Registrar | ~$9.15/year |
| Domain (.ai) | e.g. `rafale.ai` via Cloudflare Registrar | ~$80–90/year |

---

## Live Prices (per service)

### Convex
- **Free/Starter** — $0, pay-as-you-go beyond free tier
- **Professional** — $25/developer/month ← _use this for production_
  - 25M function calls included ($2.00 per additional 1M)
  - 50 GB DB storage ($0.20/GB over)
  - 100 GB file storage ($0.03/GB over)
  - 50 GB DB I/O ($0.20/GB over)
  - 50 GB data egress ($0.12/GB over)
  - 250 action compute GB-hrs ($0.30/GB-hr over)
  - Daily backups, log streaming, custom domains, email support

### Clerk
- **Hobby** — Free, up to 50k MRU/app, 3 social connections, no MFA
- **Pro** — $25/month ← _minimum for production_
  - 50k MRU included, then $0.02/MRU/month (volume tiers down to $0.012)
  - MFA, passkeys, custom email templates, unlimited social connections
  - 1 SSO connection included (additional $75/month each)
  - SMS auth: $0.01/SMS (US/CA), market rate international
- **Business** — $300/month (SOC2, advanced protections, 30-day audit logs)

### Vercel
- **Hobby** — Free (personal projects only, no teams)
- **Pro** — $20/month per seat ← _use this_
  - $20 monthly usage credit included
  - 1 TB fast data transfer ($0.15/GB over)
  - 10M CDN requests ($2/1M over)
  - 1M function invocations ($0.60/1M over)
  - Build minutes: $0.007/min (Basic) to $0.105/min (Turbo)

### Railway
- **Hobby** — $5/month (includes $5 usage credit)
- **Pro** — $20/month per workspace ← _use this_
  - $20 usage credit included
  - Memory: $0.000004/GB-sec (~$10/GB/month)
  - CPU: $0.000008/vCPU-sec (~$20/vCPU/month)
  - Egress: $0.05/GB
  - Volumes: $0.15/GB/month
  - 1,000 GB max volume, unlimited members, 30-day logs

### Cloudflare R2
| Item | Free Tier | Paid Rate |
|---|---|---|
| Storage | 10 GB/month | $0.015/GB-month |
| Class A ops (PUT, POST) | 1M/month | $4.50/million |
| Class B ops (GET) | 10M/month | $0.36/million |
| Egress | Free | Free |

### DeepSeek API (`deepseek-chat` = `deepseek-flash`)
> Off-peak rates (weekends + non-peak weekday hours — typically cheapest)

| Metric | Off-Peak | Peak |
|---|---|---|
| Input (cache miss) | $0.15/M tokens | $0.30/M tokens |
| Input (cache hit) | $0.003/M tokens | $0.006/M tokens |
| Output | $0.60/M tokens | $1.20/M tokens |

> `deepseek-v4-pro` costs ~4× more; not currently used in Rafale.

### fal.ai
| Model | Price | Used For |
|---|---|---|
| `fal-ai/flux/schnell` | $0.003/megapixel | AI backgrounds (`memes.aiBackground`) |
| `fal-ai/kling-video/v1.6/standard/text-to-video` | $0.056/second | AI clips (`memes.aiClip`) — **⚠️ deprecated** |
| `fal-ai/kling-video/v2.6/pro/text-to-video` | $0.07/second | Replacement for v1.6 |
| `fal-ai/kling-video/v3/standard/text-to-video` | $0.14/second | Newer alternative |

> A 5-second clip at v1.6 = **$0.28**. At v2.6/pro = **$0.35**. At v3/standard = **$0.70**.  
> This maps to **10 credits** per clip in `convex/lib/pricing.ts`.

### Stripe (revenue deduction, not an up-front cost)
- **2.9% + $0.30** per successful card charge
- Starter plan ($29): ~$1.14 fee → $27.86 net
- Pro plan ($99): ~$3.17 fee → $95.83 net
- Annual charge ($276 for Starter): ~$8.30 fee

### Sentry
| Plan | Price | Error Events | Retention |
|---|---|---|---|
| Developer | Free | 5k/month | 30 days |
| Team | $29/month | 50k/month | 90 days |
| Business | $89/month | 50k/month | 90 days |

### Axiom
| Plan | Price | Storage | Logs Included |
|---|---|---|---|
| Personal | Free | 25 GB | 500 GB/mo loading compute, 30-day retention |
| Axiom Cloud | $25/month platform fee + usage | 100 GB free | 1 TB/mo loading compute, configurable retention |

> Usage over free tier: $0.12/GB ingested, $0.03/GB/month stored.

### ScrapeCreators (one-time credit packs, credits don't expire)
| Pack | Price | Credits | Per 1k requests |
|---|---|---|---|
| Free | $0 | 100 credits | — |
| Freelance | $47 | 25,000 credits | $1.88 |
| Business | $497 | 500,000 credits | $0.99 |
| Enterprise | Custom | 1M+ credits | Custom |

> 1 credit = 1 API request (most endpoints). Some endpoints cost more — check docs.

### Postiz (self-hosted on Railway)
- **License cost: $0** (open source, self-hosted)
- Cost = Railway compute for the Postiz container (~0.5 vCPU, 512 MB RAM = ~$12–15/month)
- Hosted SaaS plans exist ($29–99/month) but are not needed since you self-host

### Domains (Cloudflare Registrar — at-cost, no markup)
| TLD | Registration/Renewal | Per Month |
|---|---|---|
| `.com` | ~$9.15/year | ~$0.76 |
| `.ai` | ~$80–90/year (Anguilla registry) | ~$7.00 |

> Cloudflare Registrar doesn't publish a static price list — prices shown at time of search in the dashboard. At-cost = wholesale ICANN/registry rate.

---

## Scenario 1 — Lean Launch (zero users, services warm)

> Everything at minimum viable plans, no renders, light ingestion.

| Service | Plan | Monthly |
|---|---|---|
| Convex | Professional (1 dev) | $25.00 |
| Clerk | Pro | $25.00 |
| Vercel | Pro (1 seat) | $20.00 |
| Railway | Pro (1 workspace, ~$10 compute) | $20.00 |
| Cloudflare R2 | < 10 GB — within free tier | $0.00 |
| DeepSeek | Seed data + demo (~15M tokens) | ~$2.00 |
| fal.ai | No renders yet | $0.00 |
| Sentry | Developer (Free) | $0.00 |
| Axiom | Personal (Free) | $0.00 |
| ScrapeCreators | 1× Freelance pack amortized over 3 months | ~$16.00 |
| Domain `.com` | Cloudflare Registrar | ~$0.76 |
| Domain `.ai` | Cloudflare Registrar | ~$7.00 |
| **TOTAL** | | **~$116/mo** |

---

## Scenario 2 — Active Early Production (50 workspaces, daily use)

> ~50 renders/day (mix of motion + stills), daily trend ingestion, Sentry Team for real monitoring.

| Service | Plan / Usage | Monthly |
|---|---|---|
| Convex | Professional (1 dev) | $25.00 |
| Clerk | Pro (< 50k MRU) | $25.00 |
| Vercel | Pro (bandwidth within $20 credit) | $20.00 |
| Railway | Pro (2 workers, ~$40 compute) | $40.00 |
| Cloudflare R2 | ~50 GB stored (40 GB paid) + ops | ~$1.00 |
| DeepSeek | ~100M tokens/month | ~$15.00 |
| fal.ai | ~200 clips × 5s + ~200 backgrounds | ~$60.00 |
| Sentry | Team | $29.00 |
| Axiom | Axiom Cloud | $25.00 |
| ScrapeCreators | ~25k requests/month (Freelance pack) | ~$47.00 |
| Domain `.com` + `.ai` | Both registered | ~$7.76 |
| **TOTAL** | | **~$295/mo** |

---

## Scenario 3 — Scale (500 workspaces, heavy rendering)

> High render throughput, full monitoring, multiple Railway workers.

| Service | Plan / Usage | Monthly |
|---|---|---|
| Convex | Professional (1 dev) | $25.00 |
| Clerk | Pro + MRU overage (~500k MRU × $0.018) | ~$115.00 |
| Vercel | Pro + bandwidth ($0.15/GB over 1 TB) | ~$50.00 |
| Railway | Pro (4 workers, ~$80 compute) | ~$80.00 |
| Cloudflare R2 | ~500 GB stored + heavy ops | ~$10.00 |
| DeepSeek | ~1B tokens/month | ~$150.00 |
| fal.ai | ~2,000 clips × 5s + backgrounds | ~$600.00 |
| Sentry | Team | $29.00 |
| Axiom | Axiom Cloud (heavy ingest) | ~$50.00 |
| ScrapeCreators | Business pack amortized | ~$50.00 |
| Domain `.com` + `.ai` | Both registered | ~$7.76 |
| **TOTAL** | | **~$1,167/mo** |

> At scale, **fal.ai video generation is the dominant cost** (~50% of total).  
> Switching to Kling v2.6/pro ($0.07/sec) costs ~25% more per clip vs v1.6.  
> Budget ~$1.25 per clip at v2.6/pro for a 5-second video.

---

## Warnings & Action Items

| # | Issue | Impact | Action |
|---|---|---|---|
| 1 | `fal-ai/kling-video/v1.6` is **deprecated** | Clips may break without notice | Switch `FAL_CLIP_MODEL` to `v2.6/pro` or `v3/standard` before launch |
| 2 | ScrapeCreators `/pricing` returned 404 (page may have moved) | Pricing may have changed | Verify at [scrapecreators.com](https://scrapecreators.com) directly |
| 3 | Stripe fees are ~3% of revenue | Affects net margin on subscriptions | Already baked into credit pricing model |
| 4 | Convex Professional requires email support SLA | Backend outages have no SLA on Free/Starter | Stay on Pro in production |
| 5 | Clerk MRU ≠ MAU — only returning users count | Easier to stay in free tier than expected | No action needed; monitor in Clerk dashboard |
| 6 | `.ai` domains are expensive (~$80–90/yr) | Minor but recurring | Register early via Cloudflare Registrar to lock in at-cost rate |
| 7 | Axiom Personal is 30-day retention | May miss slow bugs | Upgrade to Axiom Cloud ($25/mo) once revenue starts |

---

## Break-Even Reference

Using your pricing model from `convex/lib/pricing.ts`:

| Plan | Revenue | Cost to serve (Scenario 2) | Break-even users |
|---|---|---|---|
| Trial (free) | $0 | — | — |
| Starter ($29/mo) | $29/user | ~$295/50 = $5.90/user | **11 Starter users** covers Scenario 2 infra |
| Pro ($99/mo) | $99/user | ~$5.90/user | **4 Pro users** covers Scenario 2 infra |
| Credit pack 100 ($15) | $15 | ~$0.015/credit used | High margin on unused credits |

> At 50 paying Starter workspaces: **$1,450 MRR** vs **~$295 infra** = ~80% gross margin.

---

*Last updated: 2026-11-26. Sources: convex.dev/pricing, clerk.com/pricing, vercel.com/pricing, railway.com/pricing, developers.cloudflare.com/r2/pricing, api-docs.deepseek.com/quick_start/pricing, fal.ai/pricing, sentry.io/pricing, axiom.co/pricing, scrapecreators.com, postiz.com/pricing.*
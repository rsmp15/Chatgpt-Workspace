# Selene / Rafael — current handover (26 Dec 2026)

## Product goal
AI ad-production workspace: sign in, set up brand/workspace and products, create/edit image and video ads, save to private Library, export, review campaigns and prepare/schedule posts only when integrations are authorized. HeyOz is the primary functional reference; Fastlane and Relay Studio secondary. Preserve Selene's original features, especially Campaigns, Film Hero and FAQ. Use authorized references and original assets, not third-party source code or media without rights.

Repo: https://github.com/rsmp15/Rafael (private). Staging: https://selene-staging-rsmp15.onrender.com/ . Source branches historically `codex/selene-staging-hardening` and `codex/selene-production-test`. Last verified staging Git branch: `b3d61fa394498a5df7e9a435c80b581d4213462e` (rechecked 26 Dec); last verified Render frontend at same base, ingestion `41d7d66`, rendering `6f141ec`. Do not assume today's live revision without checking. No release from today's sprint.

## Four-lane sprint
Common starting commit: b3d61fa394498a5df7e9a435c80b581d4213462e. Four original Work conversations are represented by these regular project handoffs; they are not relocated sessions and do not transfer authorization.

| Lane / branch | Project handoff | Ownership / last state |
|---|---|---|
| Foundation — codex/selene-sprint-foundation | [01 Foundation](https://chatgpt.com/g/g-p-6cb6e15476c88191a31c309009e3225c/c/6b2f9667-7d48-83ec-9713-42537dd4ae44) | Clerk auth, workspaces/RBAC, settings/team/admin/security, credits, private media/jobs/Library, shared schema/contracts, integration and CI. Out of credits; no remote branch verified. |
| Onboarding — codex/selene-sprint-onboarding | [02 Brand and Products](https://chatgpt.com/g/g-p-6cb6e15476c88191a31c309009e3225c/c/6b2f968e-6b40-83ee-9ef8-46d8edfb55a0) | Setup, website read/manual fallback, Brand DNA, reviewed products and logo/photos, Radar. Pushed [656520c](https://github.com/rsmp15/Rafael/commit/656520cf441cd2e75ea353d5b676c4f11d5133b8); credits exhausted. |
| Creative — codex/selene-sprint-creative | [03 Creative](https://chatgpt.com/g/g-p-6cb6e15476c88191a31c309009e3225c/c/6b2f96d8-0008-83ee-8b35-a11d6e10d9bd) | Home/agent, create tools, editable image/video, templates, variants, UGC, render/exports. Reported 8 local authorization/retry tests; credits exhausted, no pushed branch verified. |
| Growth — codex/selene-sprint-growth | [04 Growth](https://chatgpt.com/g/g-p-6cb6e15476c88191a31c309009e3225c/c/6b2f970b-0ec4-83ee-92e2-7f3c3f5ffb17) | Campaigns, calendar, publishing, connections, analytics, trends, marketplace and referrals. Interrupted; no pushed branch verified. |

Foundation sole shared-contract and integration owner. Recover original unpushed checkouts before replacing writers; no duplicated implementation. Incomplete work does not become staging-ready simply by merging. Owner requested GPT-6.3 Astra Persistent for full Selene parity. Do not switch modes/models without owner approval.

## Latest onboarding fix and acceptance
656520c changes only Convex workspace backend and onboarding test. It accepts product.photoRef (null explicit opt-out, omitted legacy crawl-image inheritance), separates it from logo, rejects unfinished website reads on reviewed-product path and protects edits from duplicate finish. Commit records 67 local tests, typecheck and scoped lint; **no browser persistence, live provider or deploy verified**. The StudioWizard currently passes the selected photo to starter-ad render but finishes with name/useLogo only; SetupAssets labels photo as ads-only. Explicitly choose whether catalog gets the photo, then verify independent logo and product photo, opt-out, review, refresh, retry, no duplicate and no overwriting later edits.

## Practical gates
- Test real first-use auth and workspace isolation, validated saved Brand DNA, one reviewed product, website ingest provenance and competitor sources, manual/retry/refresh fallback, and exactly three usable no-spend starter PNGs. Verify file contents, catalog and private Library separately. 
- Real image flow: preserve brief through media selection; approval, product/logo, editable static ad, valid downloadable PNG, persistent private Library, two workspaces cannot access each other's media. 
- Video is separate: obtain quote/approval for any provider cost, run once, verify terminal result and actual playable private MP4 after refresh/download; no mock-as-live or uncertain retry.
- Campaigns, Settings, Analytics and Schedule & Post regressions; never publish or send a job without explicit authorization. CI and phone/desktop evidence on exact candidate. staging-only release through approved gates; no main/production change, credentials, billing or provider spend without approval.

## Existing assets and references
420 curated ad references (14 filters ×30) are reviewer-only private Cloudinary assets; not cleared for public publishing, do not expose signed URLs. Legacy public template assets require rights review. Starter ads should use editable named slots and original assets/brand info. Canva conversion limited; 42 original ad sequence concept: two static + one UGC per niche; do not treat a design export as live generation.

Use historical documents under `archive/` for detail. Dates and claims within them have not been updated. 

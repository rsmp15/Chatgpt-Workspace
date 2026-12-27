# Selene RC4 integration receipt
## Decision

**Local candidate verified. Hosted release remains unverified.** Use the self-contained private file `Selene-RC4-Full-8a7795b.bundle` at `8a7795b807837542cadcd0542b75777dcbab2a59`. No other download is needed with that bundle. Both independent local checkouts were clean. All four input histories are retained. No Windows machine, live account or remote repository is needed.

| Scope | Evidence |
|---|---|
| Clean clone from the returned bundle | 13 of 13 hardening stages, 809 tests in 110 application files, 13 ingest and 9 render tests, 184 script tests, app and Convex type checks, zero-warning lint, catalog checks, builds and distribution validation. |
| Priority entry points | Stale product archive rejected. Explicit archive and restore retained the ID. Audio signed 9 of 60 nearby tracks at 1440px and 4 of 60 at 390px, then recovered after simulated signing failure and 403. The reported pre-fix count of 60 comes from the isolated baseline. Autofill preserved manual copy and both references in eight field-to-request checks. Agent retry produced one estimate and retried failed cancellation safely. Full balances, ledger, jobs and posts unchanged after fixture setup. |
| Scheduling, Campaigns, Analytics | 62 focused tests including 11 fake provider ledger cases. All 16 growth browser cases passed with post counts and reservations checked. No request was delivered to a provider. |
| Public entry, Home, Library | Expected and mismatched issuer fixtures, simulated outage, onboarding, full and pilot Home editors, private export, expiry and renewal verified through synthetic routes. |
| Additional journeys | The combined suite passed after queue isolation. An extra paths run timed out at phone Library during concurrent checks. A second attempt passed Library and later timed out at desktop Radar. With all other checks finished, the entire paths command passed unchanged with the original timeouts. The cause of the timeouts is unconfirmed. |
| Release risks | Local runtime exceeded the hosted 20-minute allowance. Pilot excluded 299 reference assets. Overall rights review is pending including 12 other template images. Vite reported the encoding chunk above the advisory limit. Incomplete accessibility rules, including contrast and video captions, require human review. A delivery without a provider ID can still require manual reconciliation. |
| Unverified | Hosted authentication and real tokens, live Convex and storage, worker or provider connectivity, real scheduling, cancellation and publishing, payments, live analytics and physical devices. No deployment, external code sharing, remote push, live data changes or spend. |

## Evidence scope

The availability, creative, scheduling and growth browser checks were run on the merged app before the last test-only isolation commit. The final checkout differs from the merge in six offline harness files only. The final clean checkout passed the complete hardening command. The combined browser and extra paths checks also passed on 8a7795b. Phone tests used Chromium viewports, with touch input where enabled. The separate protected download test uses synthetic profiles. The staging, hosted E2E and provider tools were deliberately excluded.


Local branch `codex/selene-integrated-rc4`. The source was restored from the complete private handoff `libfile_e450a28852288191b192ec101187d68c`, SHA-256 `79e1d15f80ea518ca1394a51ec70b2406356c1cb65f0d8da195c399cc303695f`. Git verified 24 refs and full history. Handoff notes `libfile_5bac60d0884881918e74dc24c7b57097`.

| Input | Preserved tip | Merge |
|---|---|---|
| RC3 | d8aba599c6665ec9eb3dfef824fb2d0fc2e0c66a | base |
| 01 | cb17c5ab007dbaedfd4ecf32e125ade24c940c9b | ebcf641edfec201076dc0eabd8fad1c4359a52f2 |
| 02 | 46708efdf82d7372f998ef1a26ad0dac0989dc76 | 67e1749fdc87e55cca137f38c56bb34a6b98f9c7 |
| 03 | aefa3f3ee698d8bd17588e4c0bde483a36e64b1d | 38b9b2599dd08a728c12e2bb54103f6393bc7669 |
| 04 | cdd4df069b789dc864e9e4adca14f1a9bbf96295 | 2142e43dd3487339bb364a9263c10992608b95fb |

All four tips descend from RC3. Of the five overlapping paths, manual resolutions retained all screen registrations, both recovery and creative handlers, all standard-editor flags and both README sections. Reviewed automatic merges in TemplateOverlay (player options and safe errors) and jobs (redaction and Calendar cancellation gate). No package dependency changes. The shared pilot client still limits calls to the active fixture. Git diff --check from RC3 and Node syntax checks on six affected browser checks passed.

## Private recoverable checkpoint

Selene-RC4-8a7795b.bundle, `libfile_6a308cb940c88191a764c78cece63bd9`, SHA-256 `eef2b41189103824c817d5b63d7f7d94362b94cee3bc23de9451c95a52c8360b` contains 37 commits above RC3. Restored the private copy byte for byte in a fresh repository seeded solely with RC3 history from the full bundle. Git bundle verify, fetch, git fsck --full --no-dangling and all four ancestry checks passed. Tree `d171c620e3064fb9c054543ffc701fba2ed0c7a8`. The other prerequisite object 4d23ee7cda0e0e6bdb25c6b7469ba8a0b62efc71 is already an ancestor of RC3.

```sh
git clone -b codex/selene-native-release-candidate-3-20261226 Selene-Cloud-All-Checkpoints-20261227-0905.bundle rc4
cd rc4
git bundle verify ../Selene-RC4-8a7795b.bundle
git fetch ../Selene-RC4-8a7795b.bundle refs/heads/codex/selene-integrated-rc4:refs/heads/codex/selene-integrated-rc4
git switch codex/selene-integrated-rc4
git rev-parse HEAD HEAD^{tree}
git fsck --full --no-dangling
```

Local synthetic checks only. No live auth, tenant records, storage, paid services, publishing, push or deployment. Phone tests use Chromium viewports.

## Fixture changes

`e10ad2baa2a792f459f3d15db05c15df9342be74` includes two fixture-only commits above 2142e43. Application, service and worker sources are identical. First, 7bec7dbc53b8cb313b24d938da0994055027a059 added exact per-journey snapshots of every synthetic workspace balance, reservation, ledger entry, job and post. Its initial run stopped because the optional reservation field could be undefined in an array, which Convex rejects. The current tip uses null for absent fields so that the comparison distinguishes a missing field from zero. Do not use the intermediate 7bec7db bundle. The current incremental bundle needs RC3 history only.

Checks use Node 24.22.3, local Chromium, clean environment and synthetic data. Restore and priority receipts are `libfile_7438100863fc8191a9d45988ae78f28b` and `libfile_8377e6c6f97081918f782733c43c341d`.

The current candidate is `8a7795b807837542cadcd0542b75777dcbab2a59`. It adds isolation for the combined synthetic browser suite. Recovery tips, app, worker, service, build and dependency files remain identical to 2142e43. Compared with e10ad2b only check-pilot.mjs and check-screens.mjs differ. Git diff --check and direct Node syntax and zero-warning ESLint checks passed for both scripts.

Before isolation, `npm run test:journeys` failed on the first website retry at check-setup.mjs:509 with "Expected fixture discovery". Brand completes an actual fixture crawl. That can enqueue discovery, which the next suite's type-based worker claim then picks up for a different workspace. The standalone onboarding command passed this same step. Each named suite now has a separate synthetic Convex database, upload handler and default actors with completed contexts closed. Browser network and uncaught error assertions stay shared across the entire run. The original workspace assertion remains in place.

Earlier build / synthetic issuer / recovery receipt `libfile_bd43f8f36e508191ba7bf54f9748613a`. Growth `libfile_5e0e170c6518819198f0d3037c8ea2ac`. Full-ledger browser checks `libfile_ca3d6f702fb88191a858c75b22741c07`. Application `libfile_b75b88840aa4819180bcb93019bebd7b`.

## Standalone RC4 restore

`Selene-RC4-Full-8a7795b.bundle` is private file `libfile_a95dd99175e8819182528ec3dbdba656` (99,525,652 bytes). SHA-256 `14868bf2ee18d27c61ac9ef85db88f0d0fea51b7a0bba970e9706b7a03136c6d`. No prerequisite. I downloaded the saved version and verified its hash and bytes, verified the bundle, fetched all 25 branches in a clean bare repository and compared every original ref with the handoff. All matched. HEAD, integrated tip and tree matched. Full fsck and ancestry checks passed. Cloned the saved bundle separately for the final hardening run and copied the already-installed locked dependencies locally.

```sh
git clone -b codex/selene-integrated-rc4 Selene-RC4-Full-8a7795b.bundle selene-rc4
git -C selene-rc4 rev-parse HEAD HEAD^{tree}
git -C selene-rc4 status --short
```

Node 24.22.3, Chromium 156.0.8078.79, Playwright and isolated synthetic fixtures. No credentials or live calls. Earlier isolation checkpoint `libfile_078941f37cf48191b50fcd0da7efd4f0`.

The full restore checkpoint is `libfile_a37fae115df48191bd290e7bc36b5db0`. The first hardening pass discarded public-entry evidence when the browser harness changed mid-run. No proof or timeout checks were disabled. The clean rerun uses the recovered 8a7795b checkout with no further changes.

The combined browser rerun passed. Full transcript of that command and verified source digest `libfile_bb723dadb1388191bfd8d5920d6ebf03`. The independent hardening run using the saved bundle also passed the public entry and onboarding stage, with the onboarding proof independently verified using readProof (three hashes, 0 withheld files). Both proof checks used the same source digest `d094a80e886d3c2bebfdb476bbe29a50380ab447b52a674ddb97ca2b7ed18011`.

## Exact clean-clone hardening result

`npm run ci:hardening` in the standalone restore of 8a7795b ran 05:02:49–05:27:18 UTC on 27 December 2026. All 13 stages passed. The command's captured numeric return code was 0. The surrounding long-running shell session separately reported 1 after writing the result. No corresponding npm error or failed stage appears in the log. I rechecked the numeric result, 13 starts, 13 passes, exact commit, tree and clean Git status in a fresh command, which exited 0. Local raw output SHA-256 `1f37c2514a6b717f64b6c193f74d6bbd1c9de369ebbacd8610c1c88c6e897566`. Included selected output below.

The 24m29s wall time exceeds the 20-minute GitHub workflow timeout on this machine. The first portion overlapped with other browser checks. Hosted CI, its Node 22 runtime and its timing remain unverified. This offline test used Node 24.22.3 on the cloud machine. No budget, timeout or hosted workflow changes were made. Production build generated the local distribution only. The 38 automated accessibility scans logged zero violations with manual checks still indicated. Stage 10 checkpoint `libfile_c5660f79a3e08191909c7574d44eb940`.


## Final supplemental browser run

Command `SELENE_FLOW=demoReview,libraryContent,calendar,radar node internal/no-spend/check-pilot.mjs --screens paths`. Started 05:27:18 UTC after the other test runs. Completed at 05:29:47. Playwright Chromium, 1440×950 and touch 390×844. The guard verified the initial grant was unchanged, no jobs, credit holds, posts, blocked requests or fixture errors. Some indexed decorative files are intentionally withheld from this fixture. The separate hardening receipt is `libfile_2027e73c08f481918a4950e1a0aa7564`.

### paths (exit 0)

```text
Pilot test screenshots: /tmp/selene-image-qa-pxriXF
Local workspace and pilot recipe ready
desktop-demo-reviewed axe 4.10.3 25 rules passed, 0 violations, manual review: color-contrast, video-caption
desktop-demo-invalidated axe 4.10.3 24 rules passed, 0 violations, manual review: color-contrast
PASS demoReview desktop Valid uploaded demo is reviewed at the actual quote. Invalidation disables both reviewed submit and entry; removal returns to the ordinary 2-credit option. No generation requested.
phone-demo-reviewed axe 4.10.3 24 rules passed, 0 violations, manual review: color-contrast, video-caption
phone-demo-invalidated axe 4.10.3 23 rules passed, 0 violations, manual review: color-contrast
PASS demoReview phone Valid uploaded demo is reviewed at the actual quote. Invalidation disables both reviewed submit and entry; removal returns to the ordinary 2-credit option. No generation requested.
desktop-library-saved axe 4.10.3 27 rules passed, 0 violations, manual review: color-contrast
desktop-library-details axe 4.10.3 28 rules passed, 0 violations, manual review: color-contrast
PASS libraryContent desktop · Saved a video to Library, searched, recovered failed favourites and failed deletes, reloaded, duplicated and edited a copy, cancelled deletion and retried selected deletion on local samples.
phone-library-saved axe 4.10.3 26 rules passed, 0 violations, manual review: color-contrast
phone-library-details axe 4.10.3 27 rules passed, 0 violations, manual review: color-contrast
PASS libraryContent phone · Saved a video to Library, searched, recovered failed favourites and failed deletes, reloaded, duplicated and edited a copy, cancelled deletion and retried selected deletion on local samples.
desktop-calendar axe 4.10.3 25 rules passed, 0 violations, manual review: color-contrast
PASS calendar desktop month, week, Today, arrow keys, Space, Home and End keep exactly one date selected and the day panel in sync.
desktop-schedule-offline axe 4.10.3 29 rules passed, 0 violations, manual review: color-contrast
PASS calendar desktop disconnected channels keep Next disabled. Spread, cadence, duration, sandbox objectives, Back and Cancel respond without scheduling.
phone-calendar axe 4.10.3 23 rules passed, 0 violations, manual review: color-contrast
PASS calendar phone month, week, Today, arrow keys, Space, Home and End keep exactly one date selected and the day panel in sync.
phone-schedule-offline axe 4.10.3 27 rules passed, 0 violations, manual review: color-contrast
PASS calendar phone disconnected channels keep Next disabled. Spread, cadence, duration, sandbox objectives, Back and Cancel respond without scheduling.
phone-radar-add axe 4.10.3 23 rules passed, 0 violations, manual review: color-contrast
PASS radar Brand and Radar retain the typed competitor, search and add handle fields after intercepted discovery and tracking.
desktop-radar-ad axe 4.10.3 29 rules passed, 0 violations, manual review: color-contrast
desktop-radar-review axe 4.10.3 27 rules passed, 0 violations, manual review: color-contrast, video-caption
PASS radar Local Radar search, all sorts and Make my version open an unsent Home reference using a fictional ad.
PASS radar Offline organic remix and page confirmation recover without saving a source or pulling ads.
phone-radar-reviewer axe 4.10.3 27 rules passed, 0 violations, manual review: color-contrast
PASS radar Reviewer may browse tracked ads without managing tracking.
phone-competitor-retry axe 4.10.3 23 rules passed, 0 violations, manual review: color-contrast
PASS radar Stopped and removed a seeded local competitor. Restarting tracking was intercepted before any collection.
No jobs, credit holds, posts, ledger changes or outbound calls.
```

## Clean-clone hardening excerpts

```text
[hardening] Starting ingest typecheck
> tsc --noEmit -p tsconfig.json
[hardening] Passed ingest typecheck
[hardening] Starting ingest build
> tsc -p tsconfig.json
[hardening] Passed ingest build
[hardening] Starting ingest test
 Test Files  1 passed (1)
      Tests  13 passed (13)
[hardening] Passed ingest test
[hardening] Starting render typecheck
> tsc --noEmit -p tsconfig.json
[hardening] Passed render typecheck
[hardening] Starting render build
> tsc -p tsconfig.json
[hardening] Passed render build
[hardening] Starting render test
 Test Files  1 passed (1)
      Tests  9 passed (9)
[hardening] Passed render test
[hardening] Starting deployment, worker readiness, inventory and release tests
ℹ tests 184
ℹ pass 184
ℹ fail 0
[hardening] Passed deployment, worker readiness, inventory and release tests
[hardening] Starting catalog boundaries
[hardening] Passed catalog boundaries
[hardening] Starting types, lint, unit and integration tests, production build
> npm run typecheck && npx tsc --noEmit -p convex/tsconfig.json && npm run lint && npm test && npm run build && node scripts/check-dist.mjs
> tsc --noEmit -p .
> eslint . --max-warnings 0
 Test Files  110 passed (110)
      Tests  809 passed (809)
> tsc --noEmit -p . && vite build
dist/assets/encodeClip-ud-Nw93v.js                                     542.23 kB │ gzip: 139.96 kB
✓ built in 56.15s
check-dist: ok (no __fixtures__ in dist/)
[hardening] Passed types, lint, unit and integration tests, production build
[hardening] Starting desktop and phone, first run and public entry
Pilot test screenshots: /tmp/selene-image-qa-0FbsXo
Local workspace and pilot recipe ready
UGC video ads minimum background contrast 9.84
Product reshoots minimum background contrast 9.28
Multi-shot videos minimum background contrast 10.27
Ad creatives minimum background contrast 6.85
auth-desktop axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
auth-desktop Film Hero, login shell, sign-up, URL handoff, returning draft, link focus, preview and no workspace writes passed
UGC video ads minimum background contrast 9.87
Product reshoots minimum background contrast 9.42
Multi-shot videos minimum background contrast 10.25
Ad creatives minimum background contrast 6.80
auth-phone axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
auth-phone Film Hero, login shell, sign-up, URL handoff, returning draft, link focus, preview and no workspace writes passed
desktop-recovery both manual paths, separate logo and photo, failed save, reload, no repeat uploads and one product passed
phone-recovery both manual paths, separate logo and photo, failed save, reload, no repeat uploads and one product passed
desktop-manual reload, replacement logo, identical 1080px PNGs, one upload on retry, 50 credits, no jobs passed
phone-manual reload, replacement logo, identical 1080px PNGs, one upload on retry, 50 credits, no jobs passed
site-start axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
site-reading axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
site-failed axe 4.10.3 12 rules passed, 0 violations, manual review: color-contrast
site-review axe 4.10.3 23 rules passed, 0 violations, manual review: color-contrast
Description text / placeholder contrast 15.12 / 7.00
site-logo axe 4.10.3 21 rules passed, 0 violations, manual review: color-contrast
site-ads axe 4.10.3 21 rules passed, 0 violations, manual review: color-contrast
site-referral axe 4.10.3 15 rules passed, 0 violations, manual review: color-contrast
site Read failure, reload, retry, review, logo, three PNGs, referral, one save and return passed
mobile-site-start axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
mobile-site-reading axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
mobile-site-failed axe 4.10.3 12 rules passed, 0 violations, manual review: color-contrast
mobile-site-review axe 4.10.3 22 rules passed, 0 violations, manual review: color-contrast
Description text / placeholder contrast 15.12 / 7.00
mobile-site-logo axe 4.10.3 20 rules passed, 0 violations, manual review: color-contrast
mobile-site-ads axe 4.10.3 21 rules passed, 0 violations, manual review: color-contrast
mobile-site-referral axe 4.10.3 15 rules passed, 0 violations, manual review: color-contrast
mobile-site-save-error axe 4.10.3 18 rules passed, 0 violations, manual review: color-contrast
mobile-site Read failure, reload, retry, review, logo, three PNGs, referral, one save and return passed
Compact phone first-attempt success and text-only brand choice passed
Website fixture passed. Empty, read, failure, refresh, manual fallback, explicit retry, edited approval, no new job, reviewer.
intro-desktop-dark axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
intro-desktop axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
intro-desktop prefill, focus, validation, manual return, skip and returning user passed
intro-phone-dark axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
intro-phone axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
intro-phone prefill, focus, validation, manual return, skip and returning user passed
intro-compact-dark axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
intro-compact axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
intro-compact prefill, focus, validation, manual return, skip and returning user passed
intro-tablet-dark axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
intro-tablet axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
intro-tablet prefill, focus, validation, manual return, skip and returning user passed
faq-desktop navigation settles at 101
faq-desktop axe 4.10.3 16 rules passed, 0 violations, manual review: none
faq-desktop direct link settles at 101
faq-desktop navigation, five panels, images, collapse, keyboard, rapid changes, direct URL and reflow passed
faq-phone navigation settles at 84
faq-phone axe 4.10.3 16 rules passed, 0 violations, manual review: none
faq-phone direct link settles at 84
faq-phone navigation, five panels, images, collapse, keyboard, rapid changes, direct URL and reflow passed
faq-compact navigation settles at 84
faq-compact axe 4.10.3 16 rules passed, 0 violations, manual review: none
faq-compact direct link settles at 84
faq-compact navigation, five panels, images, collapse, keyboard, rapid changes, direct URL and reflow passed
faq-tablet navigation settles at 84
faq-tablet axe 4.10.3 16 rules passed, 0 violations, manual review: none
faq-tablet direct link settles at 84
faq-tablet navigation, five panels, images, collapse, keyboard, rapid changes, direct URL and reflow passed
faq-split navigation settles at 84
faq-split axe 4.10.3 16 rules passed, 0 violations, manual review: none
faq-split direct link settles at 84
faq-split navigation, five panels, images, collapse, keyboard, rapid changes, direct URL and reflow passed
Withheld indexed decorative assets: 0
No outbound calls, paid requests or uncaught browser errors
[hardening] Passed desktop and phone, first run and public entry
[hardening] Starting desktop and phone Home brief to home-static
Pilot test screenshots: /tmp/selene-image-qa-XJGwMi
Local workspace and pilot recipe ready
static-desktop-home axe 4.10.3 15 rules passed, 0 violations, manual review: none
static-desktop-editor axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
static-phone-home axe 4.10.3 15 rules passed, 0 violations, manual review: none
static-phone-editor axe 4.10.3 17 rules passed, 0 violations, manual review: color-contrast
static Home brief, product and extra reference, editor reload, both Back controls, direct visit, 50 credits, no submissions or ledger changes passed
Withheld indexed decorative assets: 0
No outbound calls, paid requests or uncaught browser errors
[hardening] Passed desktop and phone Home brief to home-static
[hardening] Starting desktop and phone Home brief to home-pilot
Pilot test screenshots: /tmp/selene-image-qa-4aju9z
Local workspace and pilot recipe ready
pilot-desktop-home axe 4.10.3 15 rules passed, 0 violations, manual review: none
pilot-desktop-editor axe 4.10.3 23 rules passed, 0 violations, manual review: color-contrast
pilot-phone-home axe 4.10.3 15 rules passed, 0 violations, manual review: none
pilot-phone-editor axe 4.10.3 22 rules passed, 0 violations, manual review: none
pilot Home brief, product and extra reference, editor reload, both Back controls, direct visit, 50 credits, no submissions or ledger changes passed
Withheld indexed decorative assets: 0
No outbound calls, paid requests or uncaught browser errors
[hardening] Passed desktop and phone Home brief to home-pilot
[hardening] Starting private export without providers
Owner upload, H.264 playback, byte-identical download OK
Approval pause, one motion and two GETs, saved Library export and playback after reload, HTTP 206 OK
Reviewer read-only, editor controls, separate South workspace, sample button OK
Expired signature 403 and renewed access OK; no outside requests
Screenshots: /tmp/selene-stage-mzzUtu
[hardening] Passed private export without providers
```

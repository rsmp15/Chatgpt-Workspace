# Selene RC5 · integrated offline release candidate

Candidate `c611742b32921488c1b0ed31a7de0c3ae47bc43a` on `codex/selene-integrated-rc5`, tree `d8f4ad9e04b3b4cbc68b5fb40fd3b096e79334dd`. The original RC4 remains available on `handover/rc4-verified` and `codex/selene-integrated-rc4`.

## Portable checkpoint

Private full bundle `Selene-RC5-Full-c611742.bundle`, Library ID `libfile_88138672ba34819185487c9f2af5983c`. Size 99,550,889 bytes. SHA-256 `229364ae326d6cc453e4e02572f033826aa781eb77ec770128525db6dd9746c8`. No prerequisites. The original guide was `libfile_29526e18c484819184634671301ccb0d`. The source was `libfile_8d10bb6a70ac8191b358fae22aa77a82`, SHA-256 `6ee70f7712b266b0995534660074165241728d39bcc61ae17832ea6b3ac4d979`, 99,545,410 bytes. Verified both input size and digest.

Downloaded the private RC5 copy and compared the bytes and checksum. Verified the Git bundle and restored all 35 branches into an empty bare repository. Compared all 34 original refs against the handover. Verified full Git object integrity, exact tip and tree, and ancestry for each specialist and RC4.

```sh
sha256sum Selene-RC5-Full-c611742.bundle
git clone -b codex/selene-integrated-rc5 Selene-RC5-Full-c611742.bundle selene-rc5
cd selene-rc5
git rev-parse HEAD HEAD^{tree}
git fsck --full --no-dangling
git status --short
```

## Merge record

| Branch | Preserved tip | New merge |
|---|---|---|
| RC4 | 8a7795b807837542cadcd0542b75777dcbab2a59 | rollback |
| 02 | d2084fa1a47bf19939bff4d8058148d2a3185ea9 | 20c3f64bda31f79723527e6af000239e968f4fc2 |
| 03 | 5e94c23e6864c939bb71d3d7eb3fcd3783eb3968 | 889d51fe56b9b0f05125b669369b133aaf144128 |
| 04 | a2e1c79345802514075993ed3ca2742cdc13836e | c611742b32921488c1b0ed31a7de0c3ae47bc43a |

- d2084fa1a47bf19939bff4d8058148d2a3185ea9 Load only the lists visible on each Brand tab and isolate onboarding test jobs
- a2e1c79345802514075993ed3ca2742cdc13836e Reuse scheduling receipts when the browser misses a post or plan acknowledgement
- 5e94c23e6864c939bb71d3d7eb3fcd3783eb3968 Improve Studio label contrast and check the free static editor in isolation
- 95ea838372f2636505a4316a7f500bd2a86085ba Keep Radar selections intact during tracking and verify retries do not duplicate ad pulls
- 6d679eae41f3799dc66f31a9db9502ee649d2483 Exclude removed media from Home attachments and clear withdrawn selections
- 14ec6f0a707353e6e0af88762d1aef4ffcfe2799 Index scheduled posts by local day and reuse totals across the calendar grid

Only check-pilot.mjs and check-screens.mjs conflicted. RC4 already creates an isolated database per journey, so onboarding uses that same isolated instance for the worker, session and upload handler. Retained the new reviewer cleanup, Brand read counters, existing history and Audio registrations, static-only editor, and opt-in minified navigation check. Syntax checks and git diff --check passed. No new production code was required for the merge.

The hosted Node version is 22. Local tests use Node 22.24.0, npm 10.9.11 and Chromium with synthetic actors. CI and approved-staging were inspected locally. The contract requires a successful push check on the exact candidate SHA, a single job named “Offline Selene checks” and one successful “Run offline suite” step. A local pass cannot establish staging approval or hosted acceptance. No push, deployment, real data access, posting or provider spend.

Brand, catalog, private Audio and Radar receipt `libfile_200d6892866c81918796ce3cdc3992ff`. Local screenshots and synthetic run records were checked in the workspace. No screenshots from a user's real account were used.

Studio, private media and Calendar receipt `libfile_432bcd3bac088191891f42c4775063cf`. Calendar grouping matched RC4 for every measured cell and status in both views across three time zones. Synthetic 1,000-post month medians fell from 30.66–36.58 ms to 1.81–2.33 ms during the local comparison. No page-load claim.

## Integrated smoke checks

The original returned standalone bundle was byte-compared again. No source changes since merge. All requested priority browser checks passed. The ordinary growth command hit the 60s limit during the first beforeEach build. I interrupted the restarted worker during setup and reran all 17 tests with --timeout=180000 locally. The action and expectation limits are unchanged. No hosted config changed. The first case, including cold setup, took 1.1 minutes. No live services. I checked the mobile post and campaign review captures for a visible Check Calendar warning and retained caption.

The synthetic browser paths used 1440/390 or 1366/360 widths. Browser interception verified the same request ID for both attempts of each review, with separate IDs between reviews. The server-side fake provider and Convex tests covered returned local IDs, delayed acknowledgement and exact cancellation, not real delivery. A provider response with no authoritative ID remains a manual reconciliation case. The growth fixture required no jobs or reservations and unchanged seeded post counts. Agent and Autofill compared full synthetic snapshots. The independent isolated unit checks numbered 59, including 15 in publishingLedger.

### creative

```text
10:50:45 c611742b32921488c1b0ed31a7de0c3ae47bc43a creative node internal/no-spend/check-pilot.mjs --screens creative
10:52:20 creative returned 0 in 95s
Pilot test screenshots: /tmp/selene-image-qa-QTukdf
Minified fixture JS bytes across all chunks: 3669941
Local workspace and pilot recipe ready
1440 Home → UGC, one/two demos, omission, brief length, presenter, free clips and return passed
1440 Templates → Hook + demo, signing and decode retries, switch, mismatched ID, missing price, removal and unsupported review passed
390 Home → UGC, one/two demos, omission, brief length, presenter, free clips and return passed
390 Templates → Hook + demo, signing and decode retries, switch, mismatched ID, missing price, removal and unsupported review passed
Reviewer upload and review controls disabled.
Rejected image, reference-only, empty, removed and other-workspace demos.
Unchanged: 50 available credits, 0 reserved, 0 jobs, 0 posts and identical ledger.
Withheld indexed decorative assets: 0
No outbound calls, paid requests or uncaught browser errors
```

### autofill

```text
10:52:20 c611742b32921488c1b0ed31a7de0c3ae47bc43a autofill node internal/no-spend/check-pilot.mjs --screens autofill
10:53:40 autofill returned 0 in 80s
Pilot test screenshots: /tmp/selene-image-qa-BvtT0o
Minified fixture JS bytes across all chunks: 3669941
Local workspace and pilot recipe ready
1440 Founded: 2020 editable fields and image request passed. Headline: (omitted)
1440 Offer: 20% off today editable fields and image request passed. Headline: 20% off today
1440 Range: 20 shades editable fields and image request passed. Headline: (omitted)
1440 Model: 499 editable fields and image request passed. Headline: Make room for ideas
390 Founded: 2020 editable fields and image request passed. Headline: (omitted)
390 Offer: 20% off today editable fields and image request passed. Headline: 20% off today
390 Range: 20 shades editable fields and image request passed. Headline: (omitted)
390 Model: 499 editable fields and image request passed. Headline: Make room for ideas
Both viewports retained manual copy, hidden prompt and product/reference slots. 50 available, 0 reserved, 0 jobs, 0 posts, ledger unchanged.
No outbound requests or unhandled errors.
```

### agent-review

```text
10:53:40 c611742b32921488c1b0ed31a7de0c3ae47bc43a agent-review node internal/no-spend/check-pilot.mjs --screens agent-review
10:54:55 agent-review returned 0 in 75s
Pilot test screenshots: /tmp/selene-image-qa-7eOG22
Minified fixture JS bytes across all chunks: 3669941
Local workspace and pilot recipe ready
1440 retry decision visible without scrolling: true
1440 cancel error visible without scrolling: true
1440 one retry estimate after replay, failed cancel, retried cancel and reload passed
390 retry decision visible without scrolling: true
390 cancel error visible without scrolling: true
390 one retry estimate after replay, failed cancel, retried cancel and reload passed
50 available, 0 reserved, 0 jobs and 0 posts. Ledger unchanged.
No outbound requests or unhandled errors.
```

### schedule

```text
10:54:55 c611742b32921488c1b0ed31a7de0c3ae47bc43a schedule node_modules/.bin/vitest run --maxWorkers=2 src/test/publishingLedger.test.ts src/test/publishingConvex.test.ts src/test/publishingAdapter.test.ts src/test/calendarActions.test.ts src/test/scheduleDraft.test.ts src/test/competitorRadarConvex.test.ts
10:55:09 schedule returned 0 in 14s

 RUN  v5.1.1 /workspace/selene

 ✓ src/test/competitorRadarConvex.test.ts (11 tests) 1185ms
   ✓ tracking competitors (6)
     ✓ does not pull ads twice on retry after a lost tracking response 915ms
 ✓ src/test/publishingLedger.test.ts (15 tests) 1646ms
   ✓ Schedule post through the public mutation, scheduler and non-idempotent provider (15)
     ✓ reuses the local receipt after the browser misses acknowledgement and confirms again 881ms
 ✓ src/test/calendarActions.test.ts (9 tests) 61ms
 ✓ src/test/publishingConvex.test.ts (12 tests) 6542ms
   ✓ Step 7b publishing security, attribution, lifecycle & campaigns (convex-test) (12)
     ✓ rejects stale exports and switched or duplicate targets before creating a post or a job 3999ms
     ✓ B5: rejects bad webhook token, ignores QUEUE refetch, confirms PUBLISHED, and deduplicates replays 716ms
     ✓ schedules exactly the reviewed files and captions, or rolls back the complete plan 806ms
 ✓ src/test/publishingAdapter.test.ts (7 tests) 79ms
 ✓ src/test/scheduleDraft.test.ts (5 tests) 26ms

 Test Files  6 passed (6)
      Tests  59 passed (59)
   Start at  10:54:58
   Duration  11.25s (tests 50%, transform 40%, import 7%, environment 2%, setup 1%)

    Isolate  6 workers spawned · ~507ms startup each (spawn + environment, per file)
             at least ~1.01s faster with isolate: false — reuses workers across files instead of one per file

```

### growth2

```text
10:57:04 c611742b32921488c1b0ed31a7de0c3ae47bc43a growth2 npm run test:growth-offline -- --timeout=180000 --reporter=list
11:01:12 growth2 returned 0

> rafale@2.0.0 test:growth-offline
> playwright test --config internal/no-spend/growth.config.ts --timeout=180000 --reporter=list


Running 17 tests using 1 worker

  ✓   1 [growth-offline] › e2e/growth-no-publish.spec.ts:33:3 › Selene growth without publishing › uncertain delivery and cancellation survive Calendar reload on desktop and mobile @uncertain (1.1m)
  ✓   2 [growth-offline] › e2e/growth-no-publish.spec.ts:58:3 › Selene growth without publishing › campaign draft save is visible from the last field and protects later edits (17.7s)
  ✓   3 [growth-offline] › e2e/growth-no-publish.spec.ts:98:3 › Selene growth without publishing › search separates archived briefs and cancelling an edit preserves the title (13.9s)
  ✓   4 [growth-offline] › e2e/growth-no-publish.spec.ts:126:3 › Selene growth without publishing › mobile campaign details work from the keyboard without clipping the title or submitting changes (11.9s)
  ✓   5 [growth-offline] › e2e/growth-no-publish.spec.ts:154:3 › Selene growth without publishing › keep the archive filter and search while loading older campaigns (10.5s)
  ✓   6 [growth-offline] › e2e/growth-no-publish.spec.ts:170:3 › Selene growth without publishing › review creator earnings and back out without approving a video (5.8s)
  ✓   7 [growth-offline] › e2e/growth-no-publish.spec.ts:196:3 › Selene growth without publishing › offline plan retains the caption, zone and UTC day across downloads and reload (7.3s)
  ✓   8 [growth-offline] › e2e/growth-no-publish.spec.ts:234:3 › Selene growth without publishing › preserve an edited caption when opening Connected accounts (6.0s)
  ✓   9 [growth-offline] › e2e/growth-no-publish.spec.ts:257:3 › Selene growth without publishing › immediate delivery needs explicit review, stays blocked offline and resets on Back @connected (4.9s)
  ✓  10 [growth-offline] › e2e/growth-no-publish.spec.ts:290:3 › Selene growth without publishing › a lost browser reply keeps the same review ID for post and plan retries @connected (17.9s)
  ✓  11 [growth-offline] › e2e/growth-no-publish.spec.ts:341:3 › Selene growth without publishing › manual recovery downloads a private file and the edited caption without submitting (5.5s)
  ✓  12 [growth-offline] › e2e/growth-no-publish.spec.ts:362:3 › Selene growth without publishing › a replaced video cannot inherit a promotion selection from the published post (7.6s)
  ✓  13 [growth-offline] › e2e/growth-no-publish.spec.ts:377:3 › Selene growth without publishing › review the quoted generation cost and keep the brief editable offline without reserving credits (11.8s)
  ✓  14 [growth-offline] › e2e/growth-no-publish.spec.ts:410:3 › Selene growth without publishing › truncated rankings cannot suggest a creative test on Organic (12.0s)
  ✓  15 [growth-offline] › e2e/growth-no-publish.spec.ts:427:3 › Selene growth without publishing › analytics deep links load only the reports needed by each tab (16.4s)
  ✓  16 [growth-offline] › e2e/growth-no-publish.spec.ts:453:3 › Selene growth without publishing › compare missing and measured zero outcomes in Paid ads and the campaign CSV on mobile (11.0s)
  ✓  17 [growth-offline] › e2e/growth-no-publish.spec.ts:475:3 › Selene growth without publishing › cancel a multi-page export, then export the full range once (16.5s)

  17 passed (4.1m)
```

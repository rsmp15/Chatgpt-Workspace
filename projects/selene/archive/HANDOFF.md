# Selene account handoff · 19 December 2026

Copy this prompt to the receiving account and attach the private transfer ZIP. The ZIP contains source history, a manifest, selected historical test evidence and an offline recovery helper. Keep it private. No collaborator invitation is required or authorized.

## Start of prompt

Continue Ritesh's Selene project in the private GitHub repository rsmp15/Rafael. Use GPT 6.3 Astra High only for development. Stop if it is unavailable. Work in a new, disposable copy. The original Windows checkout has unrelated edits. Leave it untouched. No pushes, merges, deployments, spend, production or staging writes, credentials, secret files, worker activation, queued jobs, live generation, account connections, public sharing, publishing or invitations unless separately authorized. Do not fetch previously denied artwork.

**First locate the latest history.** The last observed source branch was local `codex/selene-screen-review-c890c87` at short commit `c72717a`, following `a9abd73`. Its last known directory was `/workspace/scratch/ab67801bcb25/selene-screen-review/repo`. That directory was gone after strict reattachment, so its current HEAD, status and remotes could not be checked. Do not treat the archived revision as the latest. The proposed GitHub branch `codex/selene-account-handoff-20261219` was absent at transfer time. No branch was pushed. GitHub could not resolve c72717a, a9abd73, 9b06c7d, c890c87 or bc2f697. Do not infer equivalence from names. The recovered Brand DNA work is ba2d530. The older 9b06c7d and its exact patch are unconfirmed.

If a newer authorized copy is available, inspect it read-only before restoring anything. From that copy use the following commands. Display remote names only, never embedded credential URLs.

```sh
git --no-optional-locks status --short --branch
git remote
git rev-parse HEAD 'HEAD^{tree}'
git log -15 --format='%H %s'
git rev-parse --verify 'c72717a^{commit}'
git merge-base --is-ancestor a9abd73 c72717a
git merge-base --is-ancestor bc2f697b620a5ff1770e9edd7a5fe3937adfe19f c72717a
git merge-base --is-ancestor c890c87dc66085f448611876d068fdc9f76c4749 c72717a
git rev-parse --verify '9b06c7d^{commit}'
```

Check exit codes. An absent object does not demonstrate equivalence. Inspect `git show --stat` for each recovered object and compare actual patches. Preserve any newer work separately before changing anything. Do not combine unrelated histories.

## Verified recovery fallback

If the newer copy is still missing, use the four original incremental Git bundles in this ZIP as a fallback. They require a pre-existing clean, complete and authorized local Rafael clone containing the base. No GitHub connection or secret is needed by the recovery helper. The source directory must be different from the original dirty checkout. From the extracted transfer folder run the following commands, substituting the two local absolute paths. A destination must not already exist.

```sh
python3 restore.py --inspect
python3 restore.py /absolute/path/to/clean-Rafael /absolute/path/to/Rafael-recovered-bc2f697
cd /absolute/path/to/Rafael-recovered-bc2f697
git status --short --branch
git rev-parse HEAD 'HEAD^{tree}'
git log --reverse --format='%H %s' 5c4f82d98fb3279c0a183610fcda0535628b1cc5..HEAD
```

The helper uses Git locally, checks every prerequisite, verifies each tree and commit sequence, checks connectivity and creates `review/recovered-bc2f697` without a remote. It excludes the public artwork directory and environment files from the working tree. Stop on any mismatch. Missing approved local assets must be inventoried separately before running asset-dependent checks. Do not fill the gap by importing reference images.

| Stage | Commit | Expected tree |
| --- | --- | --- |
| Git prerequisite | `5c4f82d98fb3279c0a183610fcda0535628b1cc5` | Existing local Rafael copy |
| Staging review | `4f2779548096237a847e0741a96f7859ea91fd95` | `2f0876283ca7710e2e1091b45959262dae1ec5bd` |
| Product workflow | `5d74783e7c7684d1c524953cf288d257542f5143` | `52e6365ed834e211fa4338fec0ed5c366be1212a` |
| Products and PNG | `c890c87dc66085f448611876d068fdc9f76c4749` | `daa3073c11bc4a7f3c67d85a7d560902f9611b67` |
| Latest archived fallback | `bc2f697b620a5ff1770e9edd7a5fe3937adfe19f` | `e1d762cea75f7974ba423e1de27ef53ca0500e40` |

The transfer check verified all 33 commit object IDs and parent links, the four recorded tip tree IDs in the commit headers, bundle checksums and prerequisite references. The previously recorded bc2f697 patch replay matched the expected tree. A complete checkout could not be reconstructed during this transfer. The fresh computer lacked the prerequisite tree and blob objects required by the delta packs. Only the helper's inspection mode was checked here.

## What the archived commits contain

- Staging readiness, local no-spend checks, manual candidate CI and the original product-spec editor are in 4f27795. The static pilot is opt-in. Keep paid flows and external delivery gated.
- Products at `/app/brand?view=products` lead to the free private PNG editor at `/app/create/static/:templateId`. Inspect `src/components/dashboard/Products.tsx`, `ProductEditor.tsx`, `staticAds/ProductSpecPilot.tsx`, `staticAds/DesignProductPicker.tsx`, `convex/brand.ts`, `convex/staticAds.ts` and `convex/lib/productPhoto.ts`. 5d74783 and c890c87 cover owned photos and URL-only previews, an existing product returning from upload/library choice, edit, archive/restore, preserved saved facts and photo, searchable grid, favourites, adjustment, preview, reopen and export.
- 9dc5c6e and 3aae7f3 contain `scripts/screen-inventory.mjs` and `internal/no-spend/` browser fixtures. 5605d5e and bdda87e cover atomic review, explicit website-read retry and manual entry in `convex/workspaces.ts`, `convex/brand.ts`, `convex/jobs.ts` and `src/components/onboarding/`.
- 5d915cf protects catalog-only photos on active and archived products in `convex/media.ts`, `convex/r2.ts`, `convex/schema.ts` and `convex/lib/productPhoto.ts`. See `src/test/workspaceAccess.test.ts`. An unused synthetic asset was the cleanup control. No real files were removed.
- ba2d530 adds the Brand DNA overview/details in `BrandProfileSections.tsx` and `BrandView.tsx`. f114c80 scopes media and workspace activation in `src/lib/workspace.tsx`, `src/lib/mediaLinks.ts` and dashboard/workspace controls. bc2f697 guards upload finalization and lost receipts. Check `manifest.json` for the full 33-commit sequence.

## Later work missing from this transfer

Try to recover these four exact local commits before rebuilding anything. The lines below document what was observed in the original session. Their source and tests are absent from the attached Git chain.

1. `64d9f10` limited simultaneous file uploads, reused lost receipts and added a confirmation for protected brand media. Five simulated transfers produced five rows despite six finalizations, with two active transfers at peak.
2. `c007959` limited public media metadata, protected logos and saved images and kept storage keys private. The isolated rerun passed 58 focused tests.
3. `a9abd73` added the Assets grid, date grouping, search, filters, size and page controls, local favourites, selection, keyboard preview and fresh authorization on download retry. Inspect `LibraryView.tsx`, `library/MediaBank.tsx`, `library/PrivateDownload.tsx`, `library/mediaFilters.ts`, `library/AssetPanel.tsx`, `ui/Dropzone.tsx`, `useProductFavourites.ts`, `src/test/mediaFilters.test.ts` and `internal/no-spend/`. The local desktop and phone fixture compared exact downloaded bytes.
4. `c72717a` added `scripts/reference-controls.mjs`, `scripts/screen-parity.mjs`, `scripts/screen-parity.test.mjs`, `scripts/screen-proof.mjs` and `internal/no-spend/REVIEW.md`. It covered 155 reference entries. Five comparison tests passed. The combined local run covered Assets, uploads, workspace switching, Brand DNA and onboarding. Ten scoped behavior checks met the local comparison criteria, with 100 unverified, 23 blocked and 22 intentional differences. This was not a live match. It recorded 22 withheld decorative file requests.

## Evidence and checks

The attached evidence is historical. Read `evidence/` and `manifest.json`. Previous no-spend automated checks used the real app router with synthetic identities, an in-memory backend and simulated storage. The public asset inventory was incomplete. At c890c87, 504 of 508 app tests passed. Four failed across `assets.test.ts`, `inspirations.test.ts` and `staticAds.test.ts`. Keep those failures visible. The later archived catalog protection check passed 22 selected cases, with 34 skipped. Upload authorization/finalization passed 29. No broad suite ran during handoff.

For a later authorized local review only, use the locked dependencies and a network-isolated environment with no provider credentials. The pre-existing checks include the following commands. Audit the local harness and make sure approved assets and a local Chromium executable are available before browser runs. Comet is the only manual browser approved by Ritesh.

```sh
npm run typecheck
./node_modules/.bin/tsc --noEmit -p convex/tsconfig.json
npm run test:screens
npm test -- --maxWorkers=1 src/test/workspaceAccess.test.ts src/test/mediaLinks.test.ts src/test/studioSteps.test.ts
npm run test:pilot-assets
npm run test:pilot-ui
npm run test:journeys -- onboarding,brand,workspace
```

Only if the later commits are recovered, also run `npm run test:journeys -- uploads,assets` and `npm run review:parity` with fresh result files. A source-only build cannot clear the release asset gate.

## Priorities after recovery and new authorization

1. Reconcile the four missing commits first. Keep the approved original static recipe, server-side roles and signed media private. Never expose imported research previews in production. The remaining 12 template images still need review.
2. Finish Home. In `src/components/dashboard/SennaHomeView.tsx` the observed UGC, Product Ads, Clone and Explainer shortcuts currently navigate. They should select a skill, prefill the composer, preserve a typed brief and wait for Send. Compare the supplied click notes and screenshots 12–18 with `home/ComposerMenus.tsx` and `convex/lib/agentSkills.ts`. Fix broken banners with original bundled art. The Home change was still pending when work stopped.
3. Keep the signed-in Comet check separate. In an authorized test workspace, verify an owned upload survives reload, appears in the selected product and is visibly present in the private PNG, beyond checking dimensions. Verify all three sizes, saved facts after edits or archive, reviewer limits and that a different workspace cannot discover the asset or mint a fresh read URL. Existing signed URLs remain temporary bearer links. A downloaded PNG is an independent local file.
4. Keep MP4, hosted ingest/render readiness, job and retry safety, campaign approvals, launch, posting and authentic metrics as independent gates. The last reported Render worker health was 503. This was not rechecked. Use HeyOz creative references and the public Fastlane platform for separating review, launch and results. Keep unobserved behavior unverified. Do not claim launch readiness.
5. Separate future requests only: standalone FAQ HTML and OrbIntroCard after first-time sign-in, before the existing workspace setup. Preserve authentication and provisioning. Ritesh will supply both original specifications separately. Do not infer or implement them from this summary.

The unshipped landing work is separate. GitHub resolved `codex/selene-film-hero` at `37aa538691b8da762b6cd50f4961d11a4c2b0259`. Do not merge it or admin PR #49 into the recovered work. At the historical base, CI on push and pull requests was scoped to main. The added staging candidate workflow uses manual dispatch. Hosting previews and every deployment trigger could not be ruled out. No remote creation, activation or push is authorized by this handoff.

## End of prompt
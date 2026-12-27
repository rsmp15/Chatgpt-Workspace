# Selene / Rafael — RC5 recovery and continuation
**27 December 2026, 12:27 IST — recovery confirmed, release QA incomplete**

**Newer local checkpoint:** [13:15 IST Ultra + Fast continuation, verified portable RC4 delta and local fixes](LOCAL-CHECKPOINT-20261227-1315.md). All four paused at credit limit; exact RC5 unavailable locally; no deployment.

Selene is an AI marketing platform for businesses. Match verified HeyOz onboarding and shared workflows (Fastlane and Relay Studio secondary) while preserving Campaigns and other Selene-specific capabilities. This is a continuity record, not a new task or a release approval.

## Latest position
- Source repository: [rsmp15/Rafael](https://github.com/rsmp15/Rafael). Existing [staging](https://selene-staging-rsmp15.onrender.com/) was last verified at the older baseline, not RC5.
- All six newer specialist commits are now merged into RC5. Foundation saved and independently restored candidate `258a6f9`; the full integrated offline matrix remains unfinished. All four original coding sessions ended at the workspace credit limit. No source push, staging deployment, production change, live provider call, or real publishing was reported.
- The 27 December owner-supplied [engineering handover](https://chatgpt.com/library?file_id=libfile_743caf2daf84819192b63e69b62a03b1&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) requires GPT-6.3 Astra High for this specific recovery; the four resumed sessions were dispatched on High. Prior long-term Selene parity work used Astra Persistent. Confirm scope/model before the next dispatch; no fallback or credit-limit bypass.

## Separate source recovery checkpoints
Do not substitute the checksum for a different file. These are private, owner-authorized Library downloads; access does not transfer automatically to another account.

| Recovery point | Artifact, bytes and verification |
|---|---|
| RC4 rollback | [Complete RC4 + specialist source bundle](https://chatgpt.com/library?file_id=libfile_2ef8d7a97d1c81918fff166f14f37bb3&account_id=66e9627b-64dd-4da5-acfe-737f735bde25), 99,545,410 bytes. SHA-256 `6ee70f7712b266b0995534660074165241728d39bcc61ae17832ea6b3ac4d979`. Ref `handover/rc4-verified`, commit `8a7795b807837542cadcd0542b75777dcbab2a59`, tree `d171c620e3064fb9c054543ffc701fba2ed0c7a8`. Independently recovered with 34 branches and Git object checks. |
| RC5 merge checkpoint | [Merge bundle](https://chatgpt.com/library?file_id=libfile_a02adefcb58c8191ba61d5c8cef5ffe3&account_id=66e9627b-64dd-4da5-acfe-737f735bde25), 99,550,851 bytes, SHA-256 `42bda08290917efdd646f4f1fc4b3d398871eff77bec354b79a7e0afdbe34a32`. Commit `c9dec288e30649b95f87174b031d342e5fc5be6f`, tree `d8f4ad9e04b3b4cbc68b5fb40fd3b096e79334dd`. [Exact merge verification receipt](https://chatgpt.com/library?file_id=libfile_27b21ef99cb8819187ad35e8f108884c&account_id=66e9627b-64dd-4da5-acfe-737f735bde25). All 34 input refs retained, plus integration ref. |
| Latest RC5 test candidate | [Candidate bundle](https://chatgpt.com/library?file_id=libfile_0c8bc77906948191a7e314b77a70fff4&account_id=66e9627b-64dd-4da5-acfe-737f735bde25), 99,552,590 bytes (Library metadata). Candidate prefix `258a6f9`, ref `codex/selene-integrated-rc5`. Foundation reported independent restore; full SHA, tree and SHA-256 of this specific later bundle still need separate independent readback. Do not apply the earlier merge receipt to it. |

Recovery: download the latest candidate privately; record the file SHA-256 and size, run `git bundle verify` inside a new isolated repository, clone the candidate branch, verify exact HEAD/tree and all specialist ancestry, and run `git fsck --full --no-dangling`. Retain RC4 and the earlier merge as rollback. If the candidate cannot be independently restored, investigate rather than silently falling back or merging twice.

## Specialist ownership and latest test evidence
- 01 Foundation, `cb17c5ab007dbaedfd4ecf32e125ade24c940c9b`: sole integration owner, shared contracts and test infrastructure. Found stale archive rejection/fresh archive-restore, Brand query counts and attachment checks passing; focused run had timeouts, request-count mismatches and two unexpected requests blocked by the network guard. Three workflow policy tests reportedly passed with 45-minute hardening timeout; hosted CI not run.
- 02 Onboarding/Brand/Products/Radar, `d2084fa1a47bf19939bff4d8058148d2a3185ea9`: earlier `95ea838` plus latest `d2084fa` are merged. Radar no lookup while typing, stale results dropped, retry keeps initial selection. Phone Video tap timed out despite visible dialog; combined flow timed out opening Brand DNA before onboarding.
- 03 Creative/Agent/Studio, `5e94c23e6864c939bb71d3d7eb3fcd3783eb3968`: `6d679ea` and `5e94c23` merged. On fixture, Home retained unsent brief, product and extra photo during reload/Back; four automated accessibility scans clean, synthetic balance 50. No final full test result.
- 04 Growth/Campaigns/Publishing, `a2e1c79345802514075993ed3ca2742cdc13836e`: `14ec6f0` and `a2e1c79` merged. Calendar and Campaigns passed both viewports, including discarded edits staying discarded, but Dashboard → Calendar timed out in a separate run.

RC4 historically passed 13/13 offline hardening stages, 809 app tests, 206 worker/script tests, 62 focused growth tests, 16 growth browser scenarios, and 30 automated accessibility scans without violations. These are RC4 results, not proof of RC5 or of live services. The full original engineering handover contains more detail.

## Next authorized continuation
1. Restore latest RC5 in isolated worktree, verify actual bytes and the four ancestors, preserve all six changes, and checkpoint. Do not use the older RC3 prompts without updating their baseline.
2. Keep 01 sole integration writer. Independently isolate phone Video dialog/photo reload, Home → Brand DNA before onboarding, Dashboard → Calendar loading, and both guarded unexpected requests. Capture exact route/count/UI at failure before changing assertions; distinguish test waiting from product failure. Preserve already passing evidence. No easing assertions or raising timeouts indiscriminately.
3. Fix reproduced gaps only; rerun focused checks then the complete integrated offline matrix with fixture network guard, locked dependencies, synthetic balances/jobs and desktop/phone captures. Record exact candidate SHA, actual exits, complete test totals, and independent restore receipt. The longer 45-minute CI timeout is not a hosted CI pass.
4. Only after separate approval, verify live Clerk, Convex, private R2, workers, provider quotes/results, asset rights, manual accessibility, physical devices and real social integrations. No paid generations, publishing, deployment, main merges or source pushes under the current handover.

## Historical RC3 recovery (retained)
The following earlier delta remains a fallback record only, superseded by the bundles above.


## Status (26 Dec 23:55 IST)
Private source repo: https://github.com/rsmp15/Rafael. Existing staging: https://selene-staging-rsmp15.onrender.com/ . Candidate worktree D:\03_STARTUP\Selene-Native-RC3-20261226, branch codex/selene-native-release-candidate-3-20261226, commit d8aba599c6665ec9eb3dfef824fb2d0fc2e0c66a, clean. Candidate tree 9141ae2fed51d86761a699dbdfab4f249390be1d. Four lane heads: Foundation b13f228, Brand/Radar c14812a, Creative bcc28bc, Growth 4d23ee7. 23 new sprint commits integrated; one creative syntax correction. Original D:\03_STARTUP\Rafale 94 staged entries preserved. Do not modify that checkout.

Verified on RC3: 776/776 app tests, 179/179 release checks, 22/22 worker tests, 12 browser journeys, 36 desktop and 36 mobile route checks, 118 extended interaction checkpoints (32 groups), 111 axe sweeps with 0 automated violations. Invalid demo quote blocks submit; removing demo restores standard pricing. No live paid provider, deploy, or production publishing. Candidate is code-ready according to local gates, NOT live production certified. Last verified live staging was older b3d61fa, with outdated workers; verify exact deployed front/backend/worker SHA, auth and protected CI environment before real acceptance. GitHub protected environment/variables or runner budget were not verified. Original four native chats hit workspace credit limits on GPT-6.3 Astra Persistent; do not substitute for those tasks without direction.

## Recover without the departing ChatGPT workspace
The full portable delta from an independently remote-verified base is [RC3-from-b3d61fa.patch](recovery/RC3-from-b3d61fa.patch). Base b3d61fa394498a5df7e9a435c80b581d4213462e is on Rafael's remote. Patch SHA256 1a914e94140d826374b6cc88974af13c83c0cc4d47091928b14990a74765eda1. A temporary Git index applied it to the base and reproduced exact candidate tree 9141ae2fed51d86761a699dbdfab4f249390be1d. This preserves current file content, not the original merge commit history. The original worktree still has exact commit history; keep it.

Recovery: clone Rafael into a new directory (authorize independent access); checkout -b recover/selene-rc3 b3d61fa394498a5df7e9a435c80b581d4213462e; git apply --check <path-to-patch>; git apply --index <path-to-patch>; git write-tree (must match exact tree above); commit locally. Rerun repository documented checks. Do not simply overwrite source project or deploy. Previous 26 Dec handover is in archive/; the new candidate supersedes its earlier state.

## Launch prompts
Four lane-specific copy/paste briefs: [FOUR-WORKSTREAMS.md](FOUR-WORKSTREAMS.md). Use isolated new worktrees from exact RC3, each has scoped ownership. All provider spends, live publishing, deployments and credentials require separate authorization. No duplicate writers. Current owner priority is Shorts; this handover is preservation, not a request to restart Selene.

The exact delivered Selene-RC3-no-spend-QA-evidence.zip was recovered to the owner's D: continuity archive, CRC-tested, alongside the recovery notes; see [local archive](../../LOCAL-ARCHIVE.md).

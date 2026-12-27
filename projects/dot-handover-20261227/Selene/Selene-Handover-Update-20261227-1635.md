# Selene / Rafale — handover update
**27 December 2026, 16:35 IST** • Supersedes the status in the 11:03 handover; that document remains the product/architecture overview.

## Current status
All four cloud task streams resumed on GPT-6.3 Astra High. The six previously pending commits were merged into RC5. Targeted offline desktop/phone QA passed, including 17 Growth browser journeys. RC5's clean, non-concurrent Node 22 hardening run was interrupted by the workspace credit limit; do not claim all hardening stages passed for RC5. RC4 remains the last full 13/13 hardening pass. Three additional specialist commits passed independent QA and are preserved separately, not merged into RC5. The Radar cost-ceiling correction reported 65 focused tests passing but stopped during browser and backup verification; no exact new committed source was found in Library. Keep paid Radar disabled/held; do not claim that fix is complete. Hosted authentication, storage, worker connectivity, publishing, billing and asset rights are not verified. Nothing pushed, deployed or published.

## Recovery — two alternatives
Preferred if you already downloaded the 11:03 handover's five parts: assemble **Selene-Handover-20261227-1103.bundle** and verify SHA-256 `6ee70f7712b266b0995534660074165241728d39bcc61ae17832ea6b3ac4d979` (99,545,410 bytes). Apply the small **Selene-Update-20261227-1635.bundle** (11,870 bytes; SHA-256 `9aa2ff589db48a1e0e7b479cf208b5f357e4bd119a993d4bccbe89e60c1b50be`) to the original repository. It requires all four original tips, not merely RC3. The exact morning bundle was freshly downloaded and independently restored; the incremental bundle verified and imported, every new ref matched and Git fsck passed.

```bash
git clone -b handover/rc4-verified Selene-Handover-20261227-1103.bundle Selene
cd Selene
git bundle verify ../Selene-Update-20261227-1635.bundle
git fetch ../Selene-Update-20261227-1635.bundle 'refs/heads/*:refs/heads/*'
git switch handover/rc5-smoke
git rev-parse HEAD
git fsck --full --no-dangling
```
If the morning bundle has not been restored, use the newly consolidated **Selene-Handover-20261227-1635.bundle** (99,558,121 bytes; SHA-256 `90b8b34899295dcb60eefb5c97abb85c03c97f7799be9709c62244c8244efbc9`). It has no prerequisite. Git bundle verify, independent empty-repo restore, all 41 branch refs and full object integrity checks passed. Check checksum before restoring.

```bash
git clone -b handover/rc5-smoke Selene-Handover-20261227-1635.bundle Selene
git -C Selene rev-parse HEAD
git -C Selene fsck --full --no-dangling
```
Keep original backup and work isolated. Only upload source to a private, authorized Selene/Rafale project. No account/permission transfer, no push, deployment, live services or model fallback.

## Exact checkpoints and what changed
| Recovery ref | Exact SHA | Evidence |
|---|---|---|
| handover/rc4-verified | `8a7795b807837542cadcd0542b75777dcbab2a59` | 13/13 hardening rollback |
| handover/rc5-smoke | `c611742b32921488c1b0ed31a7de0c3ae47bc43a` | All six morning commits merged; verified ancestry, focused desktop/mobile smoke, 17 growth journeys, 59 focused unit checks; full hardening interrupted |
| handover/selene-02 | `d2084fa1a47bf19939bff4d8058148d2a3185ea9` | Last backed-up 02, included in RC5; Radar cost-cap fix is NOT archived |
| handover/latest-03 | `42c08e5a962d5d1dc7ab98771a2944a3085b69df` | Extra video contrast fix, parent 5e94c23; 14 tests, types/lint and actual pixel checks passed |
| handover/latest-04 | `9c23943ce0cbee3073c2cfe4bb0633d6f06f24da` | Activity mobile viewport plus focus fixes, predecessor b7e1da10b7159acd7cf5bde823781bcd2ee8ac18; 3 browser journeys, types/lint passed |

RC5 merged 02 `d2084fa`, 03 `5e94c23`, 04 `a2e1c79` while preserving old RC4 and resolving shared fixture isolation. The new 03/04 tips are **not** in RC5. Preserve branch ancestry; only merge once verified. The small incremental adds the same three named refs. No code change from the interrupted 02 budget work is included.

## Next actions in order
1. Resume Selene 02's interrupted budget branch using existing cloud thread if credits are authorized. Recover actual staged/committed changes first, identify exact SHA and collect restore evidence before repeating work. The initial cost defects: search at $4.998/$5 charges $0.002, then ads charges another $0.002; spend calculation counted only 1,000 of 2,500 rows. It reported 65 tests passing, additive schema changes, and conservative reservations (advertiser search one credit, ads/social two by repository example). Pricing is unverified; do not rely on these estimates for live spend guarantees. Verify transactionally safe global UTC-day reservations, all same-day rows, previous-day exclusion, concurrent attempts, unknown/lost response handling, exact cap, preserved matched competitor and deferred second request, pricing overruns pause. Browser tests, independently restored private bundle and schema/migration documentation are still required. No paid provider calls, live billing, credentials or production.
2. Create a separate branch from RC5, merge the verified 03 and 04 deltas and only the recovered, independently verified 02 fix when available. Confirm ancestor identities, resolve common test fixtures, rerun exact final SHA. Retain RC4 and RC5 smoke as rollback checkpoints. Keep source branch private.
3. Focused desktop/phone UI smoke: Create Video hint and enabled Generate/cost contrast (4.5 target; 7.53/≥5.55/≥5.45 isolated), no generation and disabled state unchanged; Activity warning fully visible at 320, 360, 390 and desktop, Escape/Close returns focus, outside clicks and Calendar navigation unchanged; Radar cost-cap fixtures and failure/retry. Rerun all integrated application, worker, script, both builds, type/lint, combined and growth browser tests with synthetic data and no unexpected outbound traffic.
4. Measure the clean exact-candidate suite on Node 22 without other tests running. RC4 ran 24m29s under different conditions; hosted hardening workflow is a 20m job. The verifier requires successful exact-SHA push of selene-hardening-ci.yml, job “Offline Selene checks” and successful “Run offline suite”. Keep that contract unless a deliberately tested same-SHA fail-closed replacement is needed. Do not treat the separate manual candidate workflow as accepted staging evidence. Preserve exact SHA onboarding proof across stages. No hosted dispatch in this offline task.
5. Asset review HOLD: pilot build had 12 template images, standard 311; actual bytes matched, both lack a reviewed rights manifest. 698 asset-path spreadsheet provided separately. A hash match does not establish rights. Use actual artifactDirectory and independent human-reviewed manifest; verify final integrated build; maintain provenance, consent, licence, and manual accessibility checks. No rights invention.
6. Scheduling HOLD: a permanently missing Postiz create ID leaves a remote result unconfirmed; never guess identity from caption/time or auto-retry. Known Postiz ID with missing downstream publication ID is distinct, and optional provider lookup with empty results is not proof of non-publication. Verify exact group, queue and live destination separately; unexplained deletion 404 is not independently confirmed cancellation. Real provider version, hosted auth/storage/worker, billing and production evidence require separate approved QA.
7. Save full portable bundle and actual receipts after each milestone; user prefers verified progress, not speculative feature work. GPT-6.3 Astra High only. Stop on credit/access limit; don't bypass it.

## New QA receipts (original account; source restore does not require access to links)
- RC5: https://chatgpt.com/library?file_id=libfile_0ce207728a908191baa1c9b86490607a&account_id=66e9627b-64dd-4da5-acfe-737f735bde25
- 02 budget reproduction: https://chatgpt.com/library?file_id=libfile_a1b897b9b1d081918326546c1d9eb7c7&account_id=66e9627b-64dd-4da5-acfe-737f735bde25
- 03 contrast: https://chatgpt.com/library?file_id=libfile_443971000998819188d295911f6b8772&account_id=66e9627b-64dd-4da5-acfe-737f735bde25
- 03 asset worksheet: https://chatgpt.com/library?file_id=libfile_8ba89dd8612c81918b4e27d01a81f621&account_id=66e9627b-64dd-4da5-acfe-737f735bde25
- 04 viewport: https://chatgpt.com/library?file_id=libfile_89403c288ff88191bad72b1660d1645e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25
- 04 focus: https://chatgpt.com/library?file_id=libfile_f0bc021f3fd481918711afbcf9f6270e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25
- 04 provider hold: https://chatgpt.com/library?file_id=libfile_d5c9237eb35881919b76184a784ddcb8&account_id=66e9627b-64dd-4da5-acfe-737f735bde25

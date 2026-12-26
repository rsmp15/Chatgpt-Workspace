# Selene Products: acceptance and release checks

Use [the Product workflow spec](SELENE_PRODUCT_WORKFLOW.md). Report Pass, Fail or Not Tested for each item and record the exact commit, environment, role, browser and evidence. Local fixtures are not evidence of hosted auth, live providers, worker health or posting.

## Gate A: source and no-spend candidate

| Check | Passing result |
| --- | --- |
| P01 Navigation and states | Products opens via sidebar and direct link; back/refresh retains the correct view; empty/loading/error states offer the right next action. |
| P02 Manual product lifecycle | Add without a website, validate required fields, upload or select approved media, edit, archive and restore. Reload preserves saved fields and archiving preserves prior ad drafts. |
| P03 Optional URL import | If enabled: review and correct extracted facts before save; invalid, unsupported, unreachable or partial imports recover to manual entry without losing input. If not enabled, mark deferred and verify that the first-run flow does not require it. |
| P04 Product-to-ad | Create ad from a saved product, verify the right facts and media prefill, edit the ad, save and reopen. An edit to the source product does not mutate a previously reviewed draft. |
| P05 Export | Download real, nonblank PNGs at 1080×1080, 1080×1350 and 1080×1920. Check crop, long headline wrapping and contrast. Save/reload does not alter the finished design. |
| P06 Access | Workspace A cannot see or download Workspace B media. An authorized reviewer can view/download approved work but cannot create, edit or archive it. Test server-side rejection, not just disabled buttons. |
| P07 No spend and resilience | Before/after counts show zero new paid jobs, credit holds and publishing actions. Repeat save/export or refresh on a slow connection; no duplicate records or surprise actions. |
| P08 Quality and rights | Keyboard focus, labels and mobile layout are usable. Restore expected source fixtures in an isolated checkout, run affected tests and the strict asset gate separately, and confirm excluded research media is not present in the build. Missing fixture failures must not be silently waived. |

## Gate B: hosted, signed-in no-spend rehearsal

Use a private, pinned staging candidate and Comet for manual QA. Start as a test owner, take the no-website path, add one product, create and edit one ad, reopen it and download all three sizes. Verify the reviewer path and a second workspace boundary. Capture each visible step; record role/commit, test artifact dimensions and the no-spend deltas. Keep workers and Postiz out of this gate. No public invites until the required hosted checks pass.

## Gate C: live MP4 and publishing (not covered by A or B)

Before any hosted video run, confirm queue isolation and provider access, and obtain approval for any live cost. Check explicit quotation, one authorized job per action, status and failure recovery, credit reconciliation, playback and authorized private download of the actual export. Do not infer social readiness from MP4. Test any future posting integration separately with explicit approval and an approved draft; manual handoff is the fallback.

Current evidence: `4f27795` passed its local fixture walkthrough, not Gate B. The review reported 501/505 app tests; four missing-image tests and the strict asset review remain open. Re-run with the full pinned source instead of loosening release checks.
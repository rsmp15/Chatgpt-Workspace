# Selene local continuation checkpoint — 27 Dec 2026, 13:15 IST

All four existing native Windows Codex work chats were resumed at the owner's request on GPT-6.3 Astra **Ultra + Fast** at 12:15 IST. All stopped at the workspace credit limit around 13:01 IST after approximately 46 minutes. No agent reported full release validation, no deployment was made, and the original Rafale checkout was not used for these changes. Restart only the same four chats or explicitly designated equivalents after the credit issue is resolved. The latest requested model is Ultra + Fast, not the earlier High/Persistent setting.

## Recovery and current lane checkpoints

RC4 source was recovered locally in `D:\03_STARTUP\Selene-01-Foundation\foundation-handoff.local\rc5-reconciliation\handover.git`, with original bundle `Selene-Handover-20261227-1103.bundle` (99,545,410 bytes; SHA-256 `6ee70f7712b266b0995534660074165241728d39bcc61ae17832ea6b3ac4d979`). RC4 exact commit and tree match the separate RC5 continuity record. The latest RC5 candidate `258a6f9` is still absent from that recovered local repository. The RC5 candidate, merge checkpoint and receipt are inaccessible from this account's Library connection. Ask for the exact candidate bundle and preserve the separate merge checkpoint and receipt; do not silently substitute RC4 or apply overlapping commits twice.

| Lane | Local path under D:\03_STARTUP | Branch / clean HEAD | State |
|---|---|---|---|
| 01 | Selene-01-Foundation | codex/selene-01-local-foundation / `8e2bd5d50e6001bbf3116680e301481cc9d9004a` | RC4 recovery, obsolete signed-in test heading and timeout identified; RC5 missing. Sole merge/deploy owner. |
| 02 | Selene-02-Radar | codex/selene-02-radar-recovery / `37cb32b0c6f6d0b6676a6525572ced4f6f7f0dac` | Explicit Meta search fallback committed, overlapping earlier local changes already identified in RC4; no runtime proof. Do not replay blindly. |
| 03 | Selene-03-Creative | codex/selene-03-creative-local / `27d8299b8e466f742a9a73f2c866536deb5349b8` | Empty selected chat/New chat retained when opening Home creative tool; source/test change committed but not runtime verified. |
| 04 | Selene-Growth-04 | codex/selene-growth-local-04 / `35db33170f8a4888b4e139adfb9b4db31c47bee2` | Flagged possible overlap of legacy 7-day totals with daily Meta imports, incomplete currency reporting and stale retry dialog; fixes not confirmed. |

All four local worktrees were clean at the checkpoint. Full runtime QA remains open. The RC4/RC5 historical claims in [CURRENT.md](CURRENT.md) are preserved separately.

## Portable source snapshots (independently tree-verified)

These patches are content snapshots, not original merge commit history. Each was applied to its exact base in an isolated temporary Git index and the resulting tree matched the target. No source project checkout was changed. They are fallback material, not a substitute for RC5 or authorization to deploy.

| Patch | Base | Target tree | SHA-256 |
|---|---|---|---|
| [RC4-from-b3d61fa.patch](recovery/RC4-from-b3d61fa.patch) (1,272,094 bytes) | `b3d61fa394498a5df7e9a435c80b581d4213462e` | `d171c620e3064fb9c054543ffc701fba2ed0c7a8` | `724b006eef736cc657f017fed675e0ebe441db83854342dfbc4df09aeef3844f` |
| [02 fallback](recovery/local-02-explicit-search-37cb32b.patch) (7,816 bytes) | `3b396547ba4a3bd7d86cb99a251fc57899982a43` | `6cdba0e564e0c459d3fcd06577624916bd324e86` | `ec85a6050f8648f23fb555069f1cb242c6dda1c94e0a1fbaf2bc604ead2cac17` |
| [03 local delta](recovery/local-03-chat-retention-27d8299.patch) (4,645 bytes) | `4363834` | `b03a1e5eed2eab00a120602e2200bfd90d33ecbf` | `f92219b9adccf4128b929dc9464da551806c19941b3af3b7ec0ac745bbbcabfa` |

## Deployment gates and actual staging baseline

Owner authorized deployment once release tests pass. 01 only: recover and independently verify exact RC5; reconcile local deltas against RC5; run full offline no-spend suite, then authenticated staging with real configuration and safe smoke checks. Resolve request-count failures/timeouts without weakening assertions. Identify confirmed target environment and rollback before any deployment. No paid service provisioning, real ads, paid provider calls, secret disclosure or destructive migrations without separate authorization.

Three visible Render services use `rsmp15/Rafael`, `codex/selene-production-test` with auto-deploy disabled. Actual live staging commits on 27 Dec: frontend `b3d61fa394498a5df7e9a435c80b581d4213462e` (`dep-dcmha8mc6qcc73ck6fkg`), ingestion `41d7d6674089abc203c8a35a31bfee5826ebadaa` (`dep-dclefq0473hc738fnrg0`), render worker `6f141ec023b48f4d00ea76c737ac11d5955c6bf9` (`dep-dcldv3l6e07s738ipfl0`). No separate production destination has been confirmed. A source push or green frontend alone is not completion: record actual intended and live revisions of all affected components, validated compatibility of retained revisions, authenticated end-to-end smoke and rollback evidence. No deployment happened.
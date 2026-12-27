# Selene / Rafael - verified RC3 handover, 27 Dec 2026 IST

## Status (26 Dec 23:55 IST)
Private source repo: https://github.com/rsmp15/Rafael. Existing staging: https://selene-staging-rsmp15.onrender.com/ . Candidate worktree D:\03_STARTUP\Selene-Native-RC3-20261226, branch codex/selene-native-release-candidate-3-20261226, commit d8aba599c6665ec9eb3dfef824fb2d0fc2e0c66a, clean. Candidate tree 9141ae2fed51d86761a699dbdfab4f249390be1d. Four lane heads: Foundation b13f228, Brand/Radar c14812a, Creative bcc28bc, Growth 4d23ee7. 23 new sprint commits integrated; one creative syntax correction. Original D:\03_STARTUP\Rafale 94 staged entries preserved. Do not modify that checkout.

Verified on RC3: 776/776 app tests, 179/179 release checks, 22/22 worker tests, 12 browser journeys, 36 desktop and 36 mobile route checks, 118 extended interaction checkpoints (32 groups), 111 axe sweeps with 0 automated violations. Invalid demo quote blocks submit; removing demo restores standard pricing. No live paid provider, deploy, or production publishing. Candidate is code-ready according to local gates, NOT live production certified. Last verified live staging was older b3d61fa, with outdated workers; verify exact deployed front/backend/worker SHA, auth and protected CI environment before real acceptance. GitHub protected environment/variables or runner budget were not verified. Original four native chats hit workspace credit limits on GPT-6.3 Astra Persistent; do not substitute for those tasks without direction.

## Recover without the departing ChatGPT workspace
The full portable delta from an independently remote-verified base is [RC3-from-b3d61fa.patch](recovery/RC3-from-b3d61fa.patch). Base b3d61fa394498a5df7e9a435c80b581d4213462e is on Rafael's remote. Patch SHA256 1a914e94140d826374b6cc88974af13c83c0cc4d47091928b14990a74765eda1. A temporary Git index applied it to the base and reproduced exact candidate tree 9141ae2fed51d86761a699dbdfab4f249390be1d. This preserves current file content, not the original merge commit history. The original worktree still has exact commit history; keep it.

Recovery: clone Rafael into a new directory (authorize independent access); checkout -b recover/selene-rc3 b3d61fa394498a5df7e9a435c80b581d4213462e; git apply --check <path-to-patch>; git apply --index <path-to-patch>; git write-tree (must match exact tree above); commit locally. Rerun repository documented checks. Do not simply overwrite source project or deploy. Previous 26 Dec handover is in archive/; the new candidate supersedes its earlier state.

## Launch prompts
Four lane-specific copy/paste briefs: [FOUR-WORKSTREAMS.md](FOUR-WORKSTREAMS.md). Use isolated new worktrees from exact RC3, each has scoped ownership. All provider spends, live publishing, deployments and credentials require separate authorization. No duplicate writers. Current owner priority is Shorts; this handover is preservation, not a request to restart Selene.

The exact delivered Selene-RC3-no-spend-QA-evidence.zip was recovered to the owner's D: continuity archive, CRC-tested, alongside the recovery notes; see [local archive](../../LOCAL-ARCHIVE.md).

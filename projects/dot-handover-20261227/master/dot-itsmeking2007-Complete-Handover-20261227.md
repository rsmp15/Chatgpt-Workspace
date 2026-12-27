# dot — Complete account-transition handover
**Prepared by:** dot (ChatGPT personal assistant)
**For:** Pratik
**Associated ChatGPT account email:** itsmeking2007@gmail.com
**Date:** 27 December 2026, Asia/Kolkata (IST)
**Authorized GitHub owner:** rsmp15
**Purpose:** Transfer the work and context to another account/assistant if the current subscription or Dot becomes unavailable. This is a practical project handoff, not a full conversation transcript or a claim that all work is deployed. It includes task decisions, reusable prompts, actual deliverable locations, and verified results. Keep this document private; it includes the owner's account email and local project paths. Use only accounts authorized by the owner. No credentials, passwords, API keys or access tokens are included.

## Start here — how to recover and continue

1. Download this Markdown document and all accompanying attachments while the current account is available. Save a copy outside ChatGPT (e.g. your own D: drive and a private backup).
2. Sign into your new account and attach this document as context. Authorize GitHub access to the private repositories below, either with the same GitHub account or through appropriate private access. Do not publish these projects simply to make them accessible.
3. Clone/pull the **specific handover branch or tag**, not just the old default branch. Read the repository handover / recovery README and verify its SHA. The last section of this file records the GitHub push receipts.
4. Existing ChatGPT Library files belong to the current account. Download them now; the same Library link may not work from another account. The names, byte sizes and file inventory at the end help identify actual files. A Git backup is not a backup of account history, private provider credentials, chats or personal account data.
5. Reconnect only the tools needed for the next task, on an authorized account. Do not copy stored credentials or secret environment files into Git. Restore keys using each provider's normal secret manager.
6. Give the new assistant a small, explicit next task using the prompts below and ask it to verify the exact checkpoint before editing. Work/Codex usage caps are distinct from a Dot subscription; do not try to bypass any credit/access restrictions by silently switching model or account.

## Working preferences / standing project decisions

- Call me Pratik. Keep status updates concise, concrete and frequent: what changed, exact commit/build, tests passed, what is pending, and what is blocked. When a module task finishes, check it, then assign the next specific in-scope task. Keep a separate backup at each milestone.
- Selene: **GPT-6.3 Astra Ultra only** is the latest instruction (21:31 IST on Dec 27; older High instruction superseded for the original four project chats). No fallback. Work within the original Selene project and its separate specialist branches; cloud continuations were stopped when the user corrected the target. Keep local and cloud evidence distinct. If using the four local chats, the PC must be online.
- VEGA: existing Redesign VEGA using BitChord UI chat and GPT-6.3 Astra Light only. iOS-inspired styling but reject Liquid Glass; do not alter upstream/main automatically.
- Default no deployment, no production writes, no actual live publishing, paid model calls or credential changes unless the owner explicitly approves. For actual implementation, test through user-facing entry points on desktop/mobile and preserve other changes.
- User prefers copy-ready prompts, actual screenshots/visible UI tests before big builds, meaningful per-change reports, and portable checked Git backups. LinkedIn drafts: no emoji; avoid claims without original sources and don't reupload copyrighted videos without permission.
- Local computer: Windows, environment user directory C:\Users\Ritesh Mahatme (that is a folder name, not necessarily the user's preferred name); main project work on D:. Prior C:-only cleanup did not authorize other drive/personal file deletions.

# 1. SELENE / RAFALE

**Repository:** https://github.com/rsmp15/Rafael (private; authorized GitHub owner).
**Windows project:** D:\03_STARTUP\Rafale
**Product vision:** A brand-to-ad workflow: brand setup/DNA, product catalog, editable image/video ads, private media library/export, campaign planning, organic/paid analytics and (only with permission) scheduling/publishing. HeyOz is the functional benchmark, not the name of our product. Reference: https://heyoz.com/ and https://docs.heyoz.com/llms.txt. Use docs/comparison/HEYOZ_PARITY.md at f43fd29 and current release QA docs to map features. Do not imply complete parity until manually verified. Landing redesign historically was on codex/selene-film-hero, not deployed main.

## Current candidate and important release gates

- RC3 d8aba599c6665ec9eb3dfef824fb2d0fc2e0c66a was the historical GitHub baseline.
- RC4 8a7795b807837542cadcd0542b75777dcbab2a59: 13/13 hardening stages, 809/809 app tests, 206/206 worker/scripts, 62/62 scheduling/analytics, 16/16 growth browser scenarios plus combined desktop/phone. Clean hardening took 24m29s on Node 24; hosted CI's 20-minute timeout was not verified.
- RC5 c611742b32921488c1b0ed31a7de0c3ae47bc43a, tree d8f4ad9e04b3b4cbc68b5fb40fd3b096e79334dd. Integrated six further specialist changes. Recovered exact clean Node 22 run receipt (cloud 01): 13/13 stages, 817 app tests, 24m32s. Growth 17/17, earlier targeted smoke, 59 focused tests. Original local 01 is comparing exact source/receipt; do not claim hosted CI passed. RC5 has no later local specialist commits or three later cloud accessibility changes integrated.
- Later cloud fixes: video contrast 42c08e5a962d5d1dc7ab98771a2944a3085b69df (14 checks, improved sampled labels); Activity warning viewport b7e1da10b7159acd7cf5bde823781bcd2ee8ac18 and keyboard focus 9c23943ce0cbee3073c2cfe4bb0633d6f06f24da. These were separately tested and backed up; not integrated into RC5.
- 02 cloud Radar budget patch staged tree 930c2d8dd05d0b3c0b401b4f412cb49e848a5ea2; 65 focused tests and initial browser budget scenarios reported, but final run stopped; malformed cost headers, unexpectedly high costs and retry accounting still need assurance. No final cloud Git commit for that staged tree.
- Release HOLD: paid Radar global UTC-day budget correctness, live provider delivery/billing/storage/auth, live scheduling/publishing and cancellation, human asset provenance, manual contrast+captions, hosted same-SHA CI. Pilot artifact inventory must use actual build artifact directory; 299 excluded reference pack files, 12 remaining template images are inventory, not infringement findings. No claim of copyright clearance. Exact pilot and standard inventories separate. No paid calls, deployment, real posting or live account changes during synthetic testing.

## Four original local specialist tasks (latest 21:50 IST)

All four were admitted at 21:34 IST on GPT-6.3 Astra Ultra, then interrupted at around the same time, without a displayed credit-limit error. All four Git working trees were verified clean; code commits exist but the newer local changes have NOT run through full runtime QA or final integration. Monitoring was paused to respect possible deliberate interruption. These are the original Windows project chats, not the four separate cloud tasks.

| Task | Workspace / branch | Latest saved commit | State |
|---|---|---|---|
| Selene 01 Foundation/security/integration | D:\03_STARTUP\Selene-01-Foundation / codex/selene-01-local-foundation | f0c4bc473a8ba67500e0fe9d84c828e1fbce018a | CI source timeout change 10c5c6d (35 min locally, not hosted), stricter GitHub staging identity/policy f0c4bc4. Exact RC5 receipt recovered. Test and integrate, don't deploy. |
| Selene 02 Onboarding/Brand/DNA/Products/Radar | D:\03_STARTUP\Selene-02-Radar / codex/selene-02-radar-recovery | 425552d84207d8373043108d3c36062477ce0be8 | 4098623 restores budget reservations and preserves match when ad collection deferred; 425552d keeps saving suggestions separate from tracking. Malformed/high cost and failed retry charge issues remain. |
| Selene 03 Creative Studio/Agent/ads/video | D:\03_STARTUP\Selene-03-Creative / codex/selene-03-creative-local | a02d98e8afb40caa87e64b0037fae50813a5fe32 | 27d8299 empty selected chat, 26c794c quote/approval permissions, a02d98e preserves request receipt+retry after clearing failed video. Three-commit patch applied in a Git check against recovered RC5 tree without applying it; not runtime-tested. |
| Selene 04 Campaigns/Calendar/publishing/analytics/growth | D:\03_STARTUP\Selene-Growth-04 / codex/selene-growth-local-04 | 4873b8c995b43bdbc613d2900e7b85ddb0ce4da4 | 39b51b1 stale retry dialog, 7dd5535 retry ancestry, 0bc67bc currency import, 5d63197 historical overlapping total exclusions, 4f19e5d midnight Calendar refresh, 4873b8c mobile CSV/seven-day report test. Runtime QA pending. |

Original local Codex chat identifiers (only useful if that PC/profile is still authorized): 
- 01: 01a2b1d3-1e60-7b42-81b5-c9af178184e1
- 02: 01a2b1d3-3412-7791-ae5a-a3ca99b17882
- 03: 01a2b1d3-47b8-7bc0-9843-6dc9c8a2c30f
- 04: 01a2b1d3-5767-7b23-a606-6ddd8cf3ae60

Don't rely on their conversation access on another account. The source refs and README are the durable recovery path. Main local checkout also had 94 staged tracked UI changes and two unstaged changes; preserved separate snapshots (be66599 and 626a17c, unverified, not integrated) without altering original index. Latest push receipt follows below.

## Earlier verified specialist behavior (avoid redoing without checking)

- 01 audio d34ee98: preview requests reduced from 60 to 9 desktop/4 phone, retry after synthetic 403, silent test clip worked. Auth c859bc1 public Welcome usable even when Clerk times out; protected Retry/Back to Selene; synthetic issuer matching. History cb17c5a: safe error copy without raw private markers, 40 focused checks. Original cloud foundation ae3bb2b.
- 02 cloud d2084fa1a47bf19939bff4d8058148d2a3185ea9: 780 tests, types/lint/build. Radar delayed tracking preserves selected brand; typing zero lookups; duplicate pull prevented, query count 12 to 5 in test. Slow Brand save locks fields and Escape; stale archive/restore review rejects concurrent rename; 89 focused cases. Paid Radar cap HOLD: $4.998 + $0.002 search + $0.002 ads overshoots $5; only first 1000 of 2500 records were summed. Correct global reservation, retry settlement and large ledger accounting.
- 03 cloud 5e94c23e6864c939bb71d3d7eb3fcd3783eb3968: quote errors/recovery, preserve manual claim edits, stale demo selections removed, private preview recovery, sampled contrast improved 3.06 to 5.25. 49 focused tests, both types, 30 combined browser journeys; 3 PNG export sizes. Autofil claim patterns aren't exhaustive; live render/provider and asset rights pending. Later contrast 42c08e5 standalone.
- 04 cloud a2e1c79345802514075993ed3ca2742cdc13836e: 801 tests, 17 browser journeys. Prevent duplicate remote create when receipt unknown; don't guess remote deletion. Save draft confirmation and discard dialog, separate organic/paid fetch, partial recommendations suppressed. Calendar grouped 1000 synthetic posts 7.25 to 0.54ms for grouping (not page load), responsive badges. Later warning visibility and keyboard access commits above.

## Portable bundle files

- Newest historical **Selene-Handover-20261227-1635.bundle**, 99,558,121 bytes, SHA256 90b8b34899295dcb60eefb5c97abb85c03c97f7799be9709c62244c8244efbc9, 42 refs restored, includes RC5+three later cloud fixes. Download if possible; not all later local work. **Selene-Handover-Update-20261227-1635.md** accompanying detailed doc; **Selene-Update-20261227-1635.bundle**, 11,870 bytes, SHA256 9aa2ff589db48a1e0e7b479cf208b5f357e4bd119a993d4bccbe89e60c1b50be (requires earlier bundle).
- Historical morning **Selene-Handover-20261227-1103.bundle**, 99,545,410 bytes; SHA256 6ee70f7712b266b0995534660074165241728d39bcc61ae17832ea6b3ac4d979. Distributed five ordered parts (01–05) as standalone attachments. If needed reconstruct with Python in the download folder:
```python
from pathlib import Path
p = Path("Selene-Handover-20261227-1103.bundle")
p.write_bytes(b"".join(Path(f"{p}.part{i:02}").read_bytes() for i in range(1,6)))
```
- For a complete Git bundle, use `git bundle verify FILE.bundle` in a Git repository, `git clone --bare FILE.bundle recovered.git`, `git -C recovered.git fsck --full`, then list refs and inspect target with `git -C recovered.git show -s SHA`. Incremental bundles require listed prerequisite objects; restore the appropriate baseline before importing. Never replace the owner's existing checkout or force-push. Verify SHA-256 first.

## Copy-ready prompts for continuing Selene

**Overall / Foundation**
> Continue Selene from the verified handover, not from the old GitHub main or by starting over. Use GPT-6.3 Astra Ultra only. Check exact branch, Git status, source receipt and ancestry. Recover the RC5 exact tree and latest verified separate fixes plus all four local specialist tips; review conflicts and integrate in an isolated candidate only after specialist runtime tests. Preserve all branches and staged/unstaged snapshots as separate refs. Run a clean, sequential Node 22 hardening on exact SHA (types, lint, app/worker/script tests, build, desktop + mobile browser journeys). Compare no-spend ledgers (balance/reservations/rows/jobs/posts), actual pilot vs standard output, right-to-use and accessibility gates. Distinguish local CI timing, hosted CI, live auth/storage/provider/billing unknowns. No actual provider calls, paid generation, external writes, deployments or live publishing. Provide exact commit, tests, failures, evidence, portable recovery bundle and status at every milestone. If credits stop, preserve verified progress and stop.

**Onboarding / Brand / Products / Radar**
> Continue in Selene 02 from 425552d, compare the staged cloud budget-tree work with local 4098623, preserving all other changes. Manually walk Welcome, setup, Brand tabs, Catalog, Radar and save/restore. Verify every candidate search/retry respects the global UTC-day $5 budget under concurrent workspaces, reservations and settlement, multi-thousand ledger rows, higher real charges, malformed/unknown receipts, failed retry accounting and day rollover. Keep competitor match when ads must defer; suggestions must never implicitly track or spend. Test synthetic fixture on desktop and phone and capture exact ledger deltas. Prioritize the cost gate, then keyboard/focus/accessibility. No paid Radar calls.

**Creative Studio / Agent / video**
> Continue from local a02d98e and cloud 42c08e5, don't regress RC5 publicTemplateError or private preview logic. Recheck both TypeScript checks and focused productAdBrief, agentTools, videoTemplates, libraryExtrasConvex and clipTransforms tests. On desktop and mobile manually check same-product Home/Video: cancel preserves draft, attachment updates same product, reload preserves without job or charge. Check Home empty selected chat / New chat → UGC → Back, demo withdrawal and preview recovery, separate image and video preflight controls, editable template photo/text slots, Creator clip vs AI presenter request semantics, caption-only edit/source timing. Failed Templates result → Clear → Agent original retry estimate; verify no duplicate job and unchanged ledger. Review manual contrast, keyboard and captions. No paid render/real generation; preserve code and proofs.

**Growth / Calendar / Scheduling / Analytics**
> Continue on local branch tip 4873b8c, compare cloud 9c23943 and RC5. Test stale retry confirmation, retry ancestry across cancelling intermediate drafts, concurrent lost-reply/503 vs 429; no duplicate provider job. Preserve operator warning and never infer unknown remote deletion. Check calendar Today at local midnight/week/month, focus return, viewport 320/360/390/1280/1366, mobile CSV and desktop seven-day reporting. Preserve historical records but exclude unaudited overlapping totals; surface partial analytics and distinguish query limits/missing or malformed account currency. No live sync/publish. Capture browser paths, regression results, and exact isolated commit.

**Manual QA prompt from owner (normalized)**
> Go through the platform manually, list implemented functionality and remaining loopholes against HeyOz; fix and optimize each confirmed issue and test it before moving to the next module. Give concise status on every change. Keep checking when each task completes, then assign the next safe concrete improvement. Do not claim parity or release readiness from source inspection alone.

# 2. KITE — THE CITY THAT FORGOT TOMORROW (ROBLOX FILM)

**Private GitHub handover:** https://github.com/rsmp15/Chatgpt-Workspace/tree/handover/kite-episode08-20261227/projects/shorts/kite-episode08-20261227
**Branch:** handover/kite-episode08-20261227
**Verified commit:** 1d6e739b193260b29121634af3740be5d9eade22
**Main unchanged:** a3a8db697a27ac6a328a422a26636be0e13c907a
192 files; 184 original source checksums verified, 19 normalized paths; 28 local-only originals hashed; all three V8 fingerprint source inputs byte-identical. V7/V8/geometry checks 12/12. No upload to Roblox or deployment/new rendering.
**Source ZIP:** 734,211 bytes, SHA256 0999e68e9eeefd697abfeaa2b1767ee80a9556ad19770d901d7007947c5b51de.
**Owner-private editable places ZIP:** 2,875,497 bytes, SHA256 006b3cdc016561e08b2ca38e822ab26c283b022586c7c59b8b0f7be367caf8cd. Extract both archives into the same directory to restore studio-workspace. Source and place entries matched their manifest. No third-party music embedded. Use the original authorized local mix for re-render only.
**Local project root:** D:\03_STARTUP\Make Money\tools\roblox-kits\studio-workspace\projects\Kite-The-City-That-Forgot-Tomorrow-Episode08
**Shared next-part folder:** D:\03_STARTUP\Make Money\tools\roblox-kits\studio-workspace\scripts\kite-next-part

## Episode 08 V6 → V7 → V8

V6 source: v6_master/build_v6_world.luau (world, cast, props, face cards); generate_v6_director.py (60-shot camera/action); frame_v6.luau (generated director); render_v6_chunked.py (Studio Edit-mode capture); assemble_v6.py (assembler + automated picture/audio QA); capture_v6_sheet.py (still-sheet verifier). Root STORY.json, voice-timeline.json, captions.ass, StudioMCP-Curated.py and Roblox place. V5 optimized source narration tags and existing audio mix. V4 laSenu prototype retained.
V6 had 19 shot gaps (20 source frames), duplicate frames and a visual flash. V7 separate working true 30 fps export. V8 fixes neck rotation and deterministic actor-core/environment collision, not all limb/prop collisions/IK. Original V6/V7 preserved.
V8 source: v8_master/Kite-Episode08-V8.rbxl; generate_v8_director.py, frame_v8.luau, render_v8.py, assemble_v8.py, run_v8.py, verify_v8_preflight.py, verify_v8_dense.py, QA and README.
- V8 3332 actual source frames, 720×1280 H264 30 fps, 111.0667s AAC. Master 102,090,009 bytes SHA256 8ccf615ad8cfc783efd9f9ccc5959285bf7efbc2bc8c0bf045f8da5dfdc7c546. Compact 32,874,916 bytes SHA256 1b3939f9c6eb8d8daf04d0cadb5f0eb1776fb1ab050fd6b2d77498d8e909bab2. Names Episode08-V8-MASTER.mp4 and Episode08-V8-COMPACT.mp4.
- V8 place SHA256 8739be6e160ab6b596413db6a13872229f1611f6d69b9e61ab6c24e9732a34ad. Render fingerprint ba8d2f6ea09ece0bc1370e02edce3ebcf4efbcdb5a218910716b6e59e94da1d0.
- 420 preflight and 3332 dense, max neck tilt 2.386°, joint anchor error 0.0000216 stud, 5841 environment parts (5831 solid, 10 decorative); 3475 adjustments, no unresolved actor-core overlaps. 540 visibility samples with four advisory bakery over-shoulder occlusions. Frame checks no black/whiteout/dark/duplicate source frames; audio -15 LUFS, peak -2.2 dBFS. 48 decoded frames inspected. User still found arms behind shoulders, running reversed and camera angles inadequate. Do not claim perfect anatomy or cinematic quality.
- V8 original authorized local audio v5_optimized/final-mix-v5.wav SHA256 25de0740a5345e729118c41b2772f1ff57e15f504ec00a28bcbb1ce31fa5c852. Do not fetch/re-upload third-party songs or external copyrighted assets; use only authorized original local source and properly licensed assets. Generated video exported earlier is separate from Git. Low-memory capture/encode policy: frames numbered and resumable, one decoder/filter thread, 2 x264 threads, veryfast, rc-lookahead=8:ref=2:bframes=2, verify export limited-range yuv420p (V8 full-range yuvj420p is a compatibility advisory).

## Next episode prep and verified limits

Next-part source `DirectorGuard.luau`: capture neutral Motor6D rest state; forward-only shoulder swing, audit torso-crossing and actual upper/lower/hand positions; placeFacing uses resolved travel+rig front; cameraCheck 9:16 visibility, ray occlusion, screen-direction. Four offline math tests passed; not yet tested on actual rigs. Do not use guard as proof arms never collide.
`KiteR6RunForward.json/.luau/.png/-audit.json` 20-frame 0.667s original gait; modeled ground contact ~73%, foot sliding not checked for R6.
`KiteR15RunForward.json/.luau/.png/-audit.json` 20-frame 0.667s candidate, elbow bend 72°, modeled ~95% contact/0.15-stud planted-foot wander, 4.15 studs/s. Seven stock tests passed, not verified on cast.
`shot-review.html` local native playback/60-shot review with start/middle/end, four checklist items, JSON receipt, 375px no overflow; automated UI sample checked, not actual film approval. `test_director_math.py`, `test_review_ui.py`, README, SKILL-BACKED-WORKFLOW.md, PRODUCTION-SKILLS.md.
Installed globally: 9 Vercel agent skills. Reviewed additional five skills Keywright 0.18.0 (standard R15 only), roblox-animations, roblox-vfx-animation, video-storyboard, video-qa. Keywright local plugin and adapter present; requires user to enable agent access and pair in a fresh disposable Studio test place. Do not expose pairing code or modify V8. Native curated Studio MCP for R6. Do not force R6 cast to R15 or install unverified plugins. Existing skills not copied to repo globally; handover includes reproducible references, licenses and workflows.

## Desktop rendering decision

PC checked Ryzen 7 7730U 8C/16T, AMD integrated Radeon, 16GB RAM installed; WMI reports 512MB dedicated plus shared. Memory was often low with other tasks running (roughly 1.2–2.1 GiB free physical). Blender not found in standard location/PATH, not installed or benchmarked. Prefer Roblox Studio for current pipeline; Blender EEVEE is a worthwhile comparison later for cinematic animation, not yet tested. Historical Studio V7 steady capture 1282 frames/610s = ~0.48s/frame (~2.1 captured frames/s wall throughput, NOT playback fps). Compare a representative 30-frame EEVEE benchmark at 720x1280, 30fps, numbered PNGs to D:, separate start/steady/encode, peak memory; expand to same full 8s shot only if stable. Avoid promising timings based on theoretical GPU specs, heavy Cycles/4K/volumetrics.

## Copy-ready Roblox story generation prompt

> Create an original 60–90-second vertical 9:16 Roblox cinematic short in the “In this town…” format. Use Kite and Mina if suitable. Start within the first two seconds with a clear magical rule and a visually compelling violation. Include three escalating challenges, a meaningful twist and a final image that loops back to the opening. Write complete voiceover narration, concise dialogue, emotion audio tags in square brackets, sound-design cues separate from the narration, and a shot-by-shot plan with camera angle, actor blocking, eye-line, facial expression and continuity. Keep the plot original, readable, emotional, and physically coherent. Avoid irrelevant filler, forced reverse movement, abrupt camera changes or reliance on copyrighted music. Output timings, shots, characters, props, background, transitions, and exact narration. Aim for 140–180 spoken words, adjust pacing to the actual recorded audio.

## Most recent original story (Dec 27): In This Town… Nobody Could See Tomorrow

Duration ~75–90s. Mystery/emotional twist/suspense. Narration with bracketed performance cues (voiceover text, not recorded audio). This is **next part's story draft only**, not a completed/rendered episode.

[curious] In this town, every morning, people received a letter telling them exactly what would happen tomorrow.

Some received good news. Others received warnings.

But everyone had to follow one rule.

[whispers] Never open someone else's letter.

One morning, Kite found Mina's letter lying outside her house.

[short pause]

He opened it.

[shocked] There was only one sentence.

“Tomorrow, Mina will disappear.”

[urgent] Kite ran through the town, searching every street, every shop, every house.

Finally, he found Mina standing beside the clock tower.

She was holding hundreds of unopened letters.

[softly] “Kite… these aren't predictions. They're orders.”

The clock tower wasn't telling people their futures.

It was deciding them.

[tense] As midnight approached, Kite grabbed the letters and threw them into the furnace.

The clock stopped.

The entire town fell silent.

[relieved] For the first time, everyone could choose their own tomorrow.

[short pause]

But the next morning, Kite found another letter outside his door.

[whispers] “Thank you for freeing me.”

He looked toward the empty clock tower.

[ominous] Something inside was smiling.

**Sound design:** Opening gentle ticking/mysterious ambience; reveal paper rustle then subtle bass hit; chase footsteps and escalating percussion; furnace crackling and metallic stop; ending silence then single clock tick and eerie sting. Visual ending: dark clock-tower window, glowing eyes appear, cut to black. New audio should be original/authorized; these are tags and design ideas, no audio generation for this story yet.

## Copy-ready production/QA prompt

> Build the next original Roblox short from the narration and exact audio timeline. Use the existing authorized source/next-part package. Do not open or alter the final Episode 08 V8 place. Start a disposable test place and use Keywright only for standard R15 (use existing curated Studio MCP for R6). Test actual cast rigs and Motor6D rest transforms; no arm behind shoulder/torso, no detached head or limbs, enforce expected facing based on actual collision-resolved displacement, foot planting and hand-to-prop contact, anchored environment collision and avoid clipping. Check all actual settled poses at each timed shot, 9:16 framing, eye-lines/180-degree rule, screen direction, story motivated angles, camera collision, safe margins/occlusion. Preview the same eight-second running/turning/step/grab shot and manually inspect all 60 shots/start/middle/end before full render. Review with shot-review.html; record per-shot QA receipt. Export numbered 720x1280 30fps frames in a resumable cache on D:, verify real frame count, no duplicate/flash/black/dark frames, voice sync, captions, audio levels and H264 yuv420p limited range. Keep V8 and prior versions unchanged. Produce preview + master + compact and exact hashes, report actual test evidence, no unlicensed audio or publishing. If memory is low, use one sequential capture/encode process. Do not claim model checks establish real rig quality.

# 3. VEGA DESKTOP

**GitHub:** https://github.com/rsmp15/vega-desktop (historical updates pushed to Ritesh branch; not upstream main).
**Native project:** C:\Users\Ritesh Mahatme\Documents\Codex\2026-12-18\https-github-com-rsmp15-vega-https\work\desktop
**Original chat:** Redesign VEGA using BitChord UI (native ID 01a28a39-f1e9-76b3-951a-4152623368d5).
**Model:** GPT-6.3 Astra Light only when implementing this project.
**Latest verified local Windows installer:** D:\Downloads\Vega_2.4.0_x64-setup-UI-fixes-20261222-153145.exe (unsigned, not installed). Ten focused tests, TypeScript, compact+desktop localhost UI checks passed. Earlier tested 42-case installer is historical. Build path should be verified if returning to original repo; no fresh push/deploy requested now.

## Decisions and implementation scope

- Homepage full-shape full-width hero carousel, drag left = next, right = previous, ignore tiny/vertical drags, preserve Play/Save/arrows/dots. Right panel same dark Home color. No Liquid Glass (explicitly rejected). Transparency follows active Home header-image ambiance with dark right edge; off = immediate solid #0C0D0F. Remove offending sidebar divider, use distinct Extension icon. Sidebar resizable and no overflow.
- Search suggestion click should immediately execute search rather than only fill, Home always navigates Home even when provider query exists, provider-specific “View all” on search rows. iOS-style Start over button aligned with Search/Saved. Remove overlaid cross from Continue Watching/Library card; use accessible 3-dot menu including removal/cancel. Confirm exact action semantics if uncertainty.
- Cast and Crew in film/series Info, circular portraits + characters, clickable people to dedicated iOS-style info page/filmography; title/year matching across providers. Castle TV and HdHub4u sampled credits verified; KissKh stalled and MovieBox Web lacked sample results. Don't claim all providers pass.
- Player: separate Audio and Subtitles buttons; PiP minimize and close, prev/next episode not seek, next starts from 0:00 despite saved progress; resume continues as usual. Skip Intro only known timestamps. Clean borderless iOS episode list with currently-playing jump, progress, completed indicators and responsive/resizable sidebar. Controls remain hidden on keyboard seek, show only deliberate mouse interaction or pause; compact fading iOS volume HUD, correct volume/brightness gesture direction and horizontal seek; remember PiP position/size with monitor limits. Autoplay default unchanged.
- Downloads: available quality/language only and filter episodes precisely (e.g. 360p with three matches => exactly three episodes), success/failure/in-progress counts, notify success/fail/save/queue using HeroUI toast; destructive actions use HeroUI AlertDialog. Preserve app data and test from real entry points.
- User cancelled latest upstream import and updater removal with “skip it / don't do anything”; do not restart without fresh request.
- Earlier PDFs: VEGA - Redesigned Screens.pdf (18 screens), VEGA - Home Carousel Review.pdf, VEGA - Liquid Glass UI Preview.pdf (rejected direction; not implementation).

## Copy-ready VEGA development prompt

> Work in the existing VEGA desktop project and existing Redesign VEGA using BitChord UI chat on GPT-6.3 Astra Light only. Build no unrelated features. Follow compulsory clean iOS components without liquid glass, dark right panel and Home header ambience. Verify exact requested changes against actual localhost in compact and desktop widths, test every interaction with keyboard/mouse, run focused TypeScript and regression tests, and report source SHA and visible evidence. For large redesigns first send a UI PDF before a build. Only build Windows installer when asked, save it to D:\Downloads and verify exact path/hash. No release or push unless explicitly asked. Don't modify upstream main or remove the updater; the user canceled that. Preserve older installer and user files.

# 4. Content / LinkedIn

No-emoji posts, credible original sources, no fake performance guarantee, no reuploads of third-party announcement video without rights. Images previously generated as original graphic illustrations.
- Rattle/Blood comparison: Rattle-vs-Blood-LinkedIn.png (1080x1350).
- Bloodshot: Bloodshot-LinkedIn.png.
- Claude Opus 5.6 explainer: where-ai-answers-come-from.png, 1080x1350, distinguish training, provided conversation/files, and retrieved context; not a database lookup. Source: https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf#page=11 .
- Rattle repo https://github.com/anthropics/rattle ; Sujay Jayakar launch https://x.com/sujayakar314/status/2133978343532011879 .
- Blood https://github.com/anomalyco/blood ; Kit Langton launch https://x.com/kitlangton/status/2135472599459320165 ; earlier introduction https://x.com/kitlangton/status/2119137520529375499 .
- Bloodshot https://github.com/anomalyco/bloodshot ; launch https://x.com/kitlangton/status/2136585468942893119 . Official architecture proof docs https://github.com/anomalyco/bloodshot/blob/dev/ARCHITECTURE.md#reusable-readers-live-takes-and-proofs .
- The original post URLs were corroborated by embedded/syndicated copies; direct X retrieval was blocked. LinkedIn copyright policy: https://www.linkedin.com/legal/copyright-policy . Code MIT license does not establish video rights. Credit Kit Langton and link original video rather than re-upload. Previous public publication/tag status was not verified.
- General reusable prompt: “Write a professional no-emoji LinkedIn article with an original explanatory visual, based on the official repo/docs and original creator announcement. Use plain language, give one concrete technical example, caveat early-stage limitations, avoid broad benchmark conclusions, provide original links and a thoughtful conclusion. Do not impersonate the creator or claim I built the project.”

## Exact previously delivered LinkedIn text (editable)

### Rattle

**RATTLE: What if AI-generated code had to prove it was correct?**

AI coding agents can produce thousands of lines of software in minutes. But writing code quickly and knowing that it behaves correctly are two different challenges.

Anthropic's Rattle is an experimental systems programming language inspired by Rust, designed around formal verification.

Instead of relying only on testing, developers can specify what a function requires before it runs and what it guarantees after execution. These contracts become mathematical proof obligations checked through AnTT, its proof assistant.

For example, consider a function accessing an element of an array. Rather than simply testing a few valid indexes, a caller can be required to prove that its index is within the array's bounds. That is a much stronger kind of evidence than a successful test run.

Rattle goes further by connecting verified program behavior to a formal model of x86-64 and Linux through its compiler backend. The project's demonstrations include a verified compression library, a small compiler and a ray tracer.

There are important limitations: the trusted compiler frontend, assumptions about hardware and the operating system, and known gaps in the research toolchain. Anthropic explicitly warns against production use today.

What interests me about Rattle is not the promise that AI will write perfect software. It's the possibility that AI agents could increasingly produce code together with machine-checkable evidence of its correctness.

Writing software is getting cheaper. Establishing trust in it might be the next major engineering challenge.

Official repository: [https://github.com/anthropics/rattle](<https://github.com/anthropics/rattle?utm_source=chatgpt.com>)

#Rattle #Anthropic #FormalVerification #AI #SoftwareEngineering #ProgrammingLanguages

### Blood

**BLOOD: Can a programming language make the build-and-test loop faster by design?**

As AI coding tools become more capable, the bottleneck is increasingly the time it takes to compile, test, debug and iterate on software.

Blood, an emerging programming language from Anomaly, takes an interesting approach to this problem. It compiles to native machine code and WebAssembly, with compile-time ownership checking instead of a garbage collector.

One feature I find particularly interesting is its explicit treatment of dependencies. A function declares the services it needs, such as a filesystem or clock, so those dependencies can be replaced during testing. A test can use an in-memory filesystem instead of touching a real disk, making behavior easier to isolate and reproduce.

Blood also emphasizes incremental compilation and testing, structured concurrency, property-based tests, and compile-time code generation. Its ecosystem includes native UI, networking, databases and other libraries.

Anomaly reports that a one-line compiler change checked in roughly 0.2 seconds in its own codebase. That's an interesting project-specific measurement, rather than a universal performance guarantee.

The language is already being used to explore ambitious projects such as Bloodshot, a code-first film studio. However, Blood remains an early pre-alpha project, with known gaps in ownership checking and unaudited cryptography and TLS.

The bigger idea is exciting: what if languages were designed not only for writing efficient software, but also for keeping feedback loops short enough for AI and humans to iterate together?

Fast development is valuable. Fast, reliable feedback is even more valuable.

Official repository: [https://github.com/anomalyco/blood](<https://github.com/anomalyco/blood?utm_source=chatgpt.com>)

#BloodLang #Anomaly #ProgrammingLanguages #AICoding #SoftwareEngineering #OpenSource

### Bloodshot

**BLOODSHOT: What if a film were a function of time?**

A traditional video production workflow often involves separate applications for modeling, animation, editing, compositing and sound.

Bloodshot, an open-source project from Anomaly, explores a different approach. Written in Blood, it brings those stages into a single programmable filmmaking environment.

Its most interesting concept is deterministic frame rendering. Instead of depending on the previous frame, the film can calculate a frame directly from its timeline position and inputs. This makes it possible to inspect specific moments, distribute rendering work and reproduce outputs without always starting from the beginning.

Bloodshot combines:

• 3D modeling and physically based rendering
• Procedural animation and simulations
• Motion graphics, typography and compositing
• Timeline editing, sound mixing and video export
• Programmatic inspection and quality checks

The project also allows developers to adjust exposed parameters without recompiling the entire film. An example in its repository demonstrates a path-traced ceramic cup whose material and lighting settings can be adjusted through the command line.

This approach is especially interesting in the context of AI coding agents. Instead of asking a model to generate an entire video as an opaque output, an agent could build an editable scene, inspect individual frames and refine the underlying code.

Bloodshot is still an early-stage project, and Windows support is experimental. It is not a replacement for every conventional filmmaking tool.

But it raises an exciting question: could the future of AI-assisted creative production look less like a single video-generation prompt, and more like an entire editable, programmable film studio?

Official project: [https://github.com/anomalyco/bloodshot](<https://github.com/anomalyco/bloodshot?utm_source=chatgpt.com>)

#Bloodshot #BloodLang #CreativeCoding #AI #Filmmaking #OpenSource

# 5. OJT presentation, local storage, and other completed work

- OJT PowerPoint: latest editable `Pratik_Patil_OJT_Original_Header.pptx` (2,674,088 bytes), 15 slides, three editable results tables, all 29 readings, speaker-note citations. Original screenshot header on Slide 1 should stay as an image per the owner's request; don't retype it. Source materials conflicted on name/date range, verify attribution/attendance before changing. Soil and water results only; fertilizer procedure not invented results. Earlier `Pratik_Patil_OJT_Updated_Cover.pptx`, `Pratik_Patil_OJT_Colorful_Template.pptx`, source `Pratik_Patil_OJT_Presentation_14_Slides.pdf`. Copy-ready prompt: “Replace template text with supplied Pratik Patil PDF data exactly as-is and associated photo. Put screenshot header and upper portion on first slide. Preserve original content, numbers and editable tables. Don't assume missing data or alter identity without verification.”
- Local storage request 18 Dec: explicitly C: only. npm cache cleanup freed ~3.28 GiB, C: went 4.36 to 7.64 GiB then. No deletion of D:, personal files, Downloads, Recycle Bin or Windows.old. For future: verify disk space, read-only inventory, remove only safe rebuildable data with scope approval, never indiscriminately wipe.
- Selene UI QA, VEGA PDFs, OJT deck, content graphics, Kite story/video/animation and skill workflows are compiled here with their status, not a promise to migrate all conversations or account settings. Review the attached files and restore manually on the receiving authorized account.
- If the next assistant is asked to retrieve the current Dot chats, actual closed/paused original threads are not assumed transferable. Share this handover plus repository refs, download files and copy the exact relevant brief. This document deliberately omits private internal instructions, credentials, signing URLs, and unrelated personal records.

# 6. VERIFIED GITHUB HANDOVER RECEIPTS — 27 Dec 2026, approx. 22:10 IST

**Selene** — private https://github.com/rsmp15/Rafael
- Complete recovery guide: https://github.com/rsmp15/Rafael/blob/handover-20261227-index/README.md
- Exact ref/commit manifest: https://github.com/rsmp15/Rafael/blob/handover-20261227-index/manifest.json
- RC5 tree: https://github.com/rsmp15/Rafael/tree/handover-20261227-rc5
- Index commit e2111554b5127f07491edbe75d45441e4822350e; both docs independently verified against remote blob SHAs. 40 new dated tags (39 source checkpoint refs + index). All remote tag SHAs verified, exact 42 input cloud refs and 23 local branch pointers in manifest. The original 99,558,121-byte cloud bundle was retrieved and verified by SHA, and all refs restored. Four local specialists and separately staged/unstaged UI snapshots preserved. Audited 817 new blobs; no newly reachable large binaries/media or detected real secret matches (one placeholder checked). All previous branch heads unchanged; main 35a48b500f23d6d4de56235a1d1a0b94ff305253. No PR, merge, deployment/workflow run observed. Unfinished cloud Radar staged tree remains disclosed/not finalized; new local specialist code requires full runtime QA. Tag backup does not mean integrated or deployed.
- Recovery: after authorizing the private remote, run:
```bash
git clone https://github.com/rsmp15/Rafael.git Selene
cd Selene
git fetch --tags
git show handover-20261227-index:README.md
git show handover-20261227-index:manifest.json
git switch -c review/rc5 handover-20261227-rc5
```
For local specialist work, use `handover-20261227-local-01` through `handover-20261227-local-04` and compare the exact SHA from the manifest. Do not merge prematurely. Use isolated branches and tests. Exact ZIP archive upload requested at 22:12 IST; source tags already verified, additional ZIP GitHub upload in progress as this document is prepared. 
**Kite** — private https://github.com/rsmp15/Chatgpt-Workspace/tree/handover/kite-episode08-20261227/projects/shorts/kite-episode08-20261227
- Code branch verified commit 1d6e739b193260b29121634af3740be5d9eade22. No main overwrite. Includes original source, manifest, QA and next-part scripts, README; separate source ZIP and owner-private place ZIP sent directly in chat. No music/video embedded in Git; user-owned editable places portable separately. 
- Recovery:
```bash
git clone --branch handover/kite-episode08-20261227 --single-branch https://github.com/rsmp15/Chatgpt-Workspace.git KiteHandover
cd KiteHandover/projects/shorts/kite-episode08-20261227
```
Use the README and manifest. Extract the separately delivered source/place ZIPs into the same output directory if restoring without Git. Restore the original authorized mix from local disk if re-rendering. Exact additional ZIP upload requested at 22:12 IST; initial code branch is verified, ZIP push in progress.

# 7. Saved deliverables and historical QA artifact inventory

This index is based on file metadata from the owner's current Library, not a guarantee that another account can open them. The files most useful for a new account are the actual direct ZIPs, private Git refs, current handover, master/compact MP4, latest PPT and original graphics. Historical references are preserved by filename and size. Download before switching accounts. Original archives and videos deliberately remain separate from code if their content exceeds safe Git size or contains external licensed assets. Never share this account-private inventory publicly.

| File | Bytes | Current-account file |
|---|---:|---|
| KiteR15RunForward.png | 89591 | [Download from current account](https://chatgpt.com/library?file_id=libfile_49e642f44540819191ac1bb85ac6fdba&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| KiteR6RunForward.png | 77787 | [Download from current account](https://chatgpt.com/library?file_id=libfile_ff267540c10c81919adada20387677c9&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Bloodshot-LinkedIn.png | 88065 | [Download from current account](https://chatgpt.com/library?file_id=libfile_3db9ea7994b48191a5c08b47ddf0bfde&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Rattle-vs-Blood-LinkedIn.png | 100721 | [Download from current account](https://chatgpt.com/library?file_id=libfile_f1a8f36501508191a9c145648c881abb&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Episode08-V8-MASTER.mp4 | 102090009 | [Download from current account](https://chatgpt.com/library?file_id=libfile_0e1168c1d4a481919053dd25ba6b2abd&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Episode08-V8-COMPACT.mp4 | 32874916 | [Download from current account](https://chatgpt.com/library?file_id=libfile_2de411e74730819186a6a67f0fb348b9&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handover-Update-20261227-1635.md | 8715 | [Download from current account](https://chatgpt.com/library?file_id=libfile_c883182ec09481919449a255876be6e4&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Update-20261227-1635.bundle | 11870 | [Download from current account](https://chatgpt.com/library?file_id=libfile_9275b0c6a894819184e37f59318acf64&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handover-20261227-1635.bundle | 99558121 | [Download from current account](https://chatgpt.com/library?file_id=libfile_f90506000d4c8191b1dfd5d6691c2037&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC5-04-Smoke.md | 13729 | [Download from current account](https://chatgpt.com/library?file_id=libfile_0ce207728a908191baa1c9b86490607a&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Video-Contrast-QA.md | 14767 | [Download from current account](https://chatgpt.com/library?file_id=libfile_443971000998819188d295911f6b8772&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Video-Contrast.bundle | 2418 | [Download from current account](https://chatgpt.com/library?file_id=libfile_06f1ed2c8d1481919c05fce77c88ab2e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-ReleaseReview-d2084fa1a47b.txt | 19774 | [Download from current account](https://chatgpt.com/library?file_id=libfile_a1b897b9b1d081918326546c1d9eb7c7&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC5-03-Studio-Calendar.md | 11693 | [Download from current account](https://chatgpt.com/library?file_id=libfile_432bcd3bac088191891f42c4775063cf&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Activity-Focus-9c23943ce0cb-QA.txt | 3120 | [Download from current account](https://chatgpt.com/library?file_id=libfile_f0bc021f3fd481918711afbcf9f6270e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Activity-Focus-9c23943ce0cb.bundle | 1568 | [Download from current account](https://chatgpt.com/library?file_id=libfile_8f3a6ab8e4f08191be6f54343c66c1d0&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-5e94c23-Release-Checklist.md | 8258 | [Download from current account](https://chatgpt.com/library?file_id=libfile_21cb6766aed08191ac7970449d55384d&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-5e94c23-QA-Evidence.zip | 12236791 | [Download from current account](https://chatgpt.com/library?file_id=libfile_6c305ec3128081919c21e473414a7de4&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Activity-b7e1da10b715-QA.txt | 3464 | [Download from current account](https://chatgpt.com/library?file_id=libfile_89403c288ff88191bad72b1660d1645e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Activity-b7e1da10b715.bundle | 2085 | [Download from current account](https://chatgpt.com/library?file_id=libfile_60006542b5608191b6396101f956a25d&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-5e94c23-Provenance.xlsx | 65932 | [Download from current account](https://chatgpt.com/library?file_id=libfile_8ba89dd8612c81918b4e27d01a81f621&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC5-02-Brand.md | 8252 | [Download from current account](https://chatgpt.com/library?file_id=libfile_200d6892866c81918796ce3cdc3992ff&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Provider-Receipt-a2e1c7934580-QA.txt | 4327 | [Download from current account](https://chatgpt.com/library?file_id=libfile_d5c9237eb35881919b76184a784ddcb8&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC5-01-Restore.md | 3391 | [Download from current account](https://chatgpt.com/library?file_id=libfile_7eb326e9b8f081919df9748f89e4ea07&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC5-Full-c611742.bundle | 99550889 | [Download from current account](https://chatgpt.com/library?file_id=libfile_88138672ba34819185487c9f2af5983c&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handover-20261227-1103.bundle.part05 | 19545410 | [Download from current account](https://chatgpt.com/library?file_id=libfile_9fbabc0dc91c81918db6694aa9058efd&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handover-20261227-1103.bundle.part04 | 20000000 | [Download from current account](https://chatgpt.com/library?file_id=libfile_58cf33f23240819196c992fe93a152ed&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handover-20261227-1103.bundle.part03 | 20000000 | [Download from current account](https://chatgpt.com/library?file_id=libfile_ae107d37854881918e60c1b599f982b8&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handover-20261227-1103.bundle.part02 | 20000000 | [Download from current account](https://chatgpt.com/library?file_id=libfile_967c10249fcc8191b91f4cb747ce96f6&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handover-20261227-1103.bundle.part01 | 20000000 | [Download from current account](https://chatgpt.com/library?file_id=libfile_58439234ff38819195d2c83974f540f6&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Project-Handover-20261227-1103.md | 13087 | [Download from current account](https://chatgpt.com/library?file_id=libfile_29526e18c484819184634671301ccb0d&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handover-20261227-1103.bundle | 99545410 | [Download from current account](https://chatgpt.com/library?file_id=libfile_8d10bb6a70ac8191b358fae22aa77a82&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-8a7795b-QA.md | 24414 | [Download from current account](https://chatgpt.com/library?file_id=libfile_2136e7b5d9808191bd1428813c637e99&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-Candidate-d2084fa1a47b.txt | 9327 | [Download from current account](https://chatgpt.com/library?file_id=libfile_93f801c0fd4481919760530616dcc20e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-Candidate-d2084fa1a47b.bundle | 22610 | [Download from current account](https://chatgpt.com/library?file_id=libfile_6e071ea19fe48191bebae3d980c7bbe4&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-11-Hardening.md | 16843 | [Download from current account](https://chatgpt.com/library?file_id=libfile_2027e73c08f481918a4950e1a0aa7564&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-BrandTabs-d2084fa1a47b.txt | 49991 | [Download from current account](https://chatgpt.com/library?file_id=libfile_f26c3e8ff1d48191890fc951dc0cb3d6&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-RC3-d2084fa1a47b.bundle | 3917 | [Download from current account](https://chatgpt.com/library?file_id=libfile_f9af66e9640c8191a1f4d8ba6086235a&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-10-Clean-entry.md | 14065 | [Download from current account](https://chatgpt.com/library?file_id=libfile_c5660f79a3e08191909c7574d44eb940&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-09-Combined.md | 14802 | [Download from current account](https://chatgpt.com/library?file_id=libfile_bb723dadb1388191bfd8d5920d6ebf03&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-08-Full-restore.md | 7701 | [Download from current account](https://chatgpt.com/library?file_id=libfile_a37fae115df48191bd290e7bc36b5db0&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-Full-8a7795b.bundle | 99525652 | [Download from current account](https://chatgpt.com/library?file_id=libfile_a95dd99175e8819182528ec3dbdba656&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-07-Journey-isolation.md | 4785 | [Download from current account](https://chatgpt.com/library?file_id=libfile_078941f37cf48191b50fcd0da7efd4f0&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-8a7795b.bundle | 129479 | [Download from current account](https://chatgpt.com/library?file_id=libfile_6a308cb940c88191a764c78cece63bd9&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-06-Build.md | 8327 | [Download from current account](https://chatgpt.com/library?file_id=libfile_bd43f8f36e508191ba7bf54f9748613a&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-05-Application.md | 8429 | [Download from current account](https://chatgpt.com/library?file_id=libfile_b75b88840aa4819180bcb93019bebd7b&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-RC3-Verified-a2e1c7934580-QA.txt | 28217 | [Download from current account](https://chatgpt.com/library?file_id=libfile_5f8e25ee6a8c819183031daa90a8c61e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-RC3-Verified-a2e1c7934580.bundle | 23160 | [Download from current account](https://chatgpt.com/library?file_id=libfile_d485949bf17c81918dff944cb63adafe&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Studio-Contrast-QA.md | 10810 | [Download from current account](https://chatgpt.com/library?file_id=libfile_e0272df9102481918bec102e53d04f47&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Studio-Contrast.bundle | 2560 | [Download from current account](https://chatgpt.com/library?file_id=libfile_8a6ea30fbb5c8191a2c8643612faf25c&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-04-Ledger.md | 7781 | [Download from current account](https://chatgpt.com/library?file_id=libfile_ca3d6f702fb88191a858c75b22741c07&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-Radar-95ea838372f2.txt | 7295 | [Download from current account](https://chatgpt.com/library?file_id=libfile_d6cd4eadc9bc8191b5da48db65d9ee24&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-RC3-95ea838372f2.bundle | 2452 | [Download from current account](https://chatgpt.com/library?file_id=libfile_297e09af218481918421b0f1da9bb532&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-Full-e10ad2b.bundle | 99524651 | [Download from current account](https://chatgpt.com/library?file_id=libfile_8f5fb17dae70819184f3961e499257ce&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-03-Growth.md | 5706 | [Download from current account](https://chatgpt.com/library?file_id=libfile_5e0e170c6518819198f0d3037c8ea2ac&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Creative-Media-QA.md | 28844 | [Download from current account](https://chatgpt.com/library?file_id=libfile_097fe2d6dafc8191afc6d30a9f5a8395&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Creative-Media.bundle | 2197 | [Download from current account](https://chatgpt.com/library?file_id=libfile_4b39478c51948191b7a8944551d031e3&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-e10ad2b.bundle | 128480 | [Download from current account](https://chatgpt.com/library?file_id=libfile_71f816e21d44819181cbe16bf6dabcd4&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-7bec7db.bundle | 128048 | [Download from current account](https://chatgpt.com/library?file_id=libfile_25f7df2b0d14819188098a6844acac99&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-02-Priority.md | 7343 | [Download from current account](https://chatgpt.com/library?file_id=libfile_8377e6c6f97081918f782733c43c341d&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Calendar-14ec6f0a7073-QA.txt | 21192 | [Download from current account](https://chatgpt.com/library?file_id=libfile_c1d9377986d08191a361fd722163326d&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Calendar-14ec6f0a7073.bundle | 2512 | [Download from current account](https://chatgpt.com/library?file_id=libfile_d99fd4cf7e7c8191af50419a62891e64&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-01-Restore.md | 2493 | [Download from current account](https://chatgpt.com/library?file_id=libfile_7438100863fc8191a9d45988ae78f28b&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-RC4-2142e43.bundle | 126990 | [Download from current account](https://chatgpt.com/library?file_id=libfile_86027fc4ad988191a87943f65f8ba5ce&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Resume-After-Credits-20261227-0905.md | 8134 | [Download from current account](https://chatgpt.com/library?file_id=libfile_5bac60d0884881918e74dc24c7b57097&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Cloud-All-Checkpoints-20261227-0905.bundle | 99511836 | [Download from current account](https://chatgpt.com/library?file_id=libfile_e450a28852288191b192ec101187d68c&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Analytics-cdd4df069b78-QA.txt | 12434 | [Download from current account](https://chatgpt.com/library?file_id=libfile_2f11270146508191814e89f26785215e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Analytics-cdd4df069b78.bundle | 2622 | [Download from current account](https://chatgpt.com/library?file_id=libfile_f1bd4b4103d481918b4829cea75a9844&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-RC3-to-cb17c5a.bundle | 22948 | [Download from current account](https://chatgpt.com/library?file_id=libfile_d85aec7cbbe48191bd2293b24a0e4199&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-cb17c5a-QA.md | 2190 | [Download from current account](https://chatgpt.com/library?file_id=libfile_e1dd3f96e0288191a98679b43c6d5a97&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-History-cb17c5a.bundle | 5806 | [Download from current account](https://chatgpt.com/library?file_id=libfile_c5593820750081918464ea48abbe9e3e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-Products-46708efdf82d.txt | 6975 | [Download from current account](https://chatgpt.com/library?file_id=libfile_cfffda76be7881918da3b1abe6fd2649&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-RC3-46708efdf82d.bundle | 3527 | [Download from current account](https://chatgpt.com/library?file_id=libfile_e835fae67e448191afd6435e18eeb365&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Creative-Recovery-QA.md | 12265 | [Download from current account](https://chatgpt.com/library?file_id=libfile_5e8dd048a364819182514f72d4b28310&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Creative-Recovery.bundle | 3909 | [Download from current account](https://chatgpt.com/library?file_id=libfile_61061bfc92008191ba9b3bfe0e2fd25e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Campaigns-574702967feb-QA.txt | 13704 | [Download from current account](https://chatgpt.com/library?file_id=libfile_a67216a7f5008191931dcd9476df891e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Campaigns-574702967feb.bundle | 2162 | [Download from current account](https://chatgpt.com/library?file_id=libfile_16c4533c96d081919614e5fe75959db0&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-c859bc1-QA.md | 1723 | [Download from current account](https://chatgpt.com/library?file_id=libfile_03e2aca775148191869359ebacd0db69&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-Auth-c859bc1.bundle | 2593 | [Download from current account](https://chatgpt.com/library?file_id=libfile_84ff7a0dcea08191a9399be34885bed6&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-Brand-4f729d5bd6bf.txt | 5640 | [Download from current account](https://chatgpt.com/library?file_id=libfile_4270772350bc81918012e264f761d54d&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-RC3-4f729d5bd6bf.bundle | 2419 | [Download from current account](https://chatgpt.com/library?file_id=libfile_fd8c42612ff48191bce4b4ff6675ff5d&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Autofill-QA.md | 25676 | [Download from current account](https://chatgpt.com/library?file_id=libfile_b3a10917e3c4819199d5883750783536&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Autofill.bundle | 7124 | [Download from current account](https://chatgpt.com/library?file_id=libfile_d4a457946a0c8191a55c6b6b5253f731&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Scheduler-6d384737ce66-QA.txt | 20187 | [Download from current account](https://chatgpt.com/library?file_id=libfile_7ab32ccbb6c48191aca427fb4cfe2140&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-Scheduler-6d384737ce66.bundle | 10866 | [Download from current account](https://chatgpt.com/library?file_id=libfile_c029952cab448191be7030b17462549c&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-d34ee98-QA.md | 2484 | [Download from current account](https://chatgpt.com/library?file_id=libfile_43f705a5682c8191b5daa75e5492c38a&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-Audio-d34ee98.bundle | 3024 | [Download from current account](https://chatgpt.com/library?file_id=libfile_ad34f66025dc8191b2adff66e4e21194&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-Entry-ca8b44d39aec.txt | 19317 | [Download from current account](https://chatgpt.com/library?file_id=libfile_ca247de021148191bd759c4a4eb53d8c&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-ae3bb2b-QA.md | 5994 | [Download from current account](https://chatgpt.com/library?file_id=libfile_63462cd41bdc81918695c10c97d66acc&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Resume-After-Credits-20261227.md | 5679 | [Download from current account](https://chatgpt.com/library?file_id=libfile_6c134779abdc819198ba7c5cfa999db6&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Cloud-All-Checkpoints-20261227.bundle | 99465701 | [Download from current account](https://chatgpt.com/library?file_id=libfile_0509e67717ac8191bdb64f1257a83436&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Creative-ce4d527-QA.md | 5582 | [Download from current account](https://chatgpt.com/library?file_id=libfile_a656f06c17888191abc0cd981d18cc38&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-02-RC3-ca8b44d39aec.bundle | 11914 | [Download from current account](https://chatgpt.com/library?file_id=libfile_202663539ac48191a241098397e62a3e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-03-Creative-RC3-Cloud.bundle | 13927 | [Download from current account](https://chatgpt.com/library?file_id=libfile_b105408f956c81918f4551451ba97991&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-RC3-d5f578c07fef-QA.txt | 6474 | [Download from current account](https://chatgpt.com/library?file_id=libfile_4a1a092c320081919042ec5ae9991f0e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-04-RC3-d5f578c07fef.bundle | 21514 | [Download from current account](https://chatgpt.com/library?file_id=libfile_cc399e02d56c8191b6796ce99b223d1a&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-01-RC3-ae3bb2b.bundle | 12534 | [Download from current account](https://chatgpt.com/library?file_id=libfile_02063024f07c8191981cfbfc622d0e2c&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Cloud-Handoff-20261227.md | 5026 | [Download from current account](https://chatgpt.com/library?file_id=libfile_1b26028ba73c8191a778bfb9d88b8fd5&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Cloud-Handoff-20261227-0021.bundle | 99435490 | [Download from current account](https://chatgpt.com/library?file_id=libfile_e570ed2044a08191b0393061d6ccc09b&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| where-ai-answers-come-from.png | 212673 | [Download from current account](https://chatgpt.com/library?file_id=libfile_97a5c962b10c8191bdae552807311ff4&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Manual-Recovery.bundle | 5283 | [Download from current account](https://chatgpt.com/library?file_id=libfile_dc5f0c9dd4c4819193c623932e9ceb40&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Selene-Handoff.md | 4785 | [Download from current account](https://chatgpt.com/library?file_id=libfile_d676dadfb228819198b9d54cb4777a7c&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| VEGA - Home Carousel Review.pdf | 1094212 | [Download from current account](https://chatgpt.com/library?file_id=libfile_1fca89a840088191837a7bb97c08e467&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| VEGA - Liquid Glass UI Preview.pdf | 3070080 | [Download from current account](https://chatgpt.com/library?file_id=libfile_90ba0a0372bc8191ab1845c0c873a07e&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| VEGA - Redesigned Screens.pdf | 4835359 | [Download from current account](https://chatgpt.com/library?file_id=libfile_c4887d82cff881918144547ba280b26f&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Pratik_Patil_OJT_Original_Header.pptx | 2674088 | [Download from current account](https://chatgpt.com/library?file_id=libfile_8026e8f92b4481918b681edc6d7417ae&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Pratik_Patil_OJT_Updated_Cover.pptx | 2286142 | [Download from current account](https://chatgpt.com/library?file_id=libfile_cdf9f320f7488191a5223a4da51a5ca8&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Pratik_Patil_OJT_Colorful_Template.pptx | 2621315 | [Download from current account](https://chatgpt.com/library?file_id=libfile_7c3751d58b2481918029507649fac3ff&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Pratik_Patil_OJT_Presentation_14_Slides.pdf | 1739848 | [Download from current account](https://chatgpt.com/library?file_id=libfile_1ea1493a14148191b2523a153a66f1ec&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Kite source/handover ZIP (new) | 734211 | [Current account download](https://chatgpt.com/library?file_id=libfile_0b53948a08a48191906c145ee3c7ca35&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |
| Kite owner-only editable Roblox places ZIP | 2875497 | [Current account download](https://chatgpt.com/library?file_id=libfile_611ceb9d72d881918ace9bb7cf094e35&account_id=66e9627b-64dd-4da5-acfe-737f735bde25) |

**Transfer note:** The user may lose subscription access. Save offline copies of this document and accompanying attachments immediately. Do not rely on historical private links working in another account. The verified private GitHub repositories are the primary durable source recovery method. This handover is for Pratik and authorized assistants only.


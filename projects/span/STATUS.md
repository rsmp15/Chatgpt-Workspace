# Span — separate component-library notes

Repo https://github.com/rsmp15/span. This project is not the same as HeroUI or Selene. User stopped the separate HeroUI fork request; no action requested on Span in this conversation.

Last observed catalog integration 75a6777 (106 families: 44 core + 62 motion). Historical source receipts: Flutter 2d5d427 [run](https://github.com/rsmp15/span/actions/runs/51953692902); SwiftUI a0aa81b [job](https://github.com/rsmp15/span/actions/runs/51960355599/job/160651973280); Kotlin e4fbf9b [job](https://github.com/rsmp15/span/actions/runs/51959705693/job/160649939565). These are separate source receipts, not fresh physical-device or exact integrated-main parity proof. Native video pilot verification was a separate workstream; interaction passes or an APK do not prove playable video captures. Check current branch and artifact before claiming video readiness.

Flutter HeroUI-like alternative discussed: https://pub.dev/packages/bc_ui (community Dart port, not automatic converter; verify widget behavior). Also https://forui.dev/ . No new fork created; user canceled that task.

## 27 December 2026 — verified static docs candidate (not deployed)

- [CI run 52119718813](https://github.com/rsmp15/span/actions/runs/52119718813) succeeded with workflow revision `cbfc9357247229429167e6dca3b8f9a2468c64d9` and separately pinned site source `39a9ab3`. [Verification job](https://github.com/rsmp15/span/actions/runs/52119718813/job/161161507981) compared parsed manifest records, reused the archived v19 bytes, passed media inventory, Markdown/read-only MCP, browser/source-copy/navigation and selected bezel checks. The re-downloaded candidate archive contained 2,407 identical files. Browser receipt: 399 native source references, 133 overview cards. Build only; no live deployment or fresh physical-device tests established.
- Candidate artifacts are distinct from the older v19 input archive. Both expire **10 January 2027, 14:13 UTC (19:43 IST)**. Retain the exact archive and digest if authorized; never silently regenerate recordings or equate this candidate with the public site.

| Artifact | Size | SHA-256 |
|---|---:|---|
| [Site ZIP 17979974171](https://github.com/rsmp15/span/actions/runs/52119718813/artifacts/17979974171) | 52,552,197 bytes | `a8da98c60f2a1617214cd7072a56bc0bdfe931eba1dba3c6c2ec544c92cfcf7b` |
| [Provenance ZIP 17980950857](https://github.com/rsmp15/span/actions/runs/52119718813/artifacts/17980950857) | 187,756 bytes | `c7ac22199b071074e4ed1813518d1143d8338a60bffa6b0463ac9d4f04c62ae1` |

The artifact sizes and digests are the GitHub metadata; the backup records the links and hashes, not the ZIP bytes.

### Native consumer and renderer qualification
- Source `dd8369d1ae7d146e690b439f8b1f2c158e44794d`: [Flutter iOS 133 examples](https://github.com/rsmp15/span/actions/runs/52076846033/job/161146117298) and [SwiftUI 133 simulator-layout receipts](https://github.com/rsmp15/span/actions/runs/52076846033/job/161120322496) observed in separate jobs. Do not combine distinct reruns into an all-green claim.
- [Android API 36 Flutter Glass](https://github.com/rsmp15/span/actions/runs/52076846033/job/161024193570) passed 12 examples using the emulator-only debug `--no-enable-impeller` fallback. [Isolated normal-renderer switch diagnostic](https://github.com/rsmp15/span/actions/runs/52114951438/job/161146291870) on `37f3d93` logged Impeller OpenGLES despite guest Vulkan features, then lost emulator/ADB before test completion. No claim of physical Android phone, default renderer or Vulkan pass. The web candidate does not close these native runtime gaps.
- If adoption is requested, test one actual-device normal-renderer component first, then expand. No source edits, CI rerun or publication authorized by this note.

